import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import OutCall "http-outcalls/outcall";
import Stripe "stripe/stripe";

actor {
  include MixinStorage();

  // Access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type Material = {
    #gold_fill;
    #sterling_silver;
    #rose_gold_plated;
  };

  public type ProductCategory = {
    #necklace;
    #ring;
    #bracelet;
  };

  public type Product = {
    id : Text;
    title : Text;
    description : Text;
    price : Nat;
    materialVariants : [Material];
    inventoryPerVariant : [(Material, Nat)];
    personalizationOptions : {
      engravingText : Bool;
      monogram : Bool;
      birthstone : Bool;
      chainLength : Bool;
    };
    leadTimeLabel : Text;
    category : ProductCategory;
    image : Text;
  };

  module ProductModule {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.title, p2.title);
    };
  };

  public type LineItem = {
    productId : Text;
    variant : Material;
    engravingText : ?Text;
    fontChoice : ?Text;
    caseOption : ?Text;
    monogram : ?Text;
    birthstoneColor : ?Text;
    chainLength : ?Text;
    quantity : Nat;
    unitPrice : Nat;
    giftWrap : Bool;
    giftMessage : ?Text;
  };

  public type ShippingInfo = {
    name : Text;
    email : Text;
    address : Text;
    shippingSpeed : {
      #standard_5_7_days;
      #express_2_3_days;
      #overnight;
    };
  };

  public type ShopOrder = {
    id : Text;
    lineItems : [LineItem];
    shipping : ShippingInfo;
    totalAmount : Nat;
    createdAt : Time.Time;
  };

  module ShopOrderModule {
    public func compare(o1 : ShopOrder, o2 : ShopOrder) : Order.Order {
      Text.compare(o1.id, o2.id);
    };
  };

  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  // State
  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Text, ShopOrder>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Stripe configuration (admin-only)
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update Stripe configuration");
    };
    stripeConfiguration := ?config;
  };

  // Transform function for HTTP outcalls (needed for Stripe integration)
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Helper to get Stripe configuration (will trap if not set properly)
  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  // Stripe payment integration — open to all (guests can pay)
  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  // Helper to get product by ID
  func getProductByIdInternal(productId : Text) : Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  // Product Management — Admin only
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func deleteProduct(productId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    products.remove(productId);
  };

  // Order Management
  // createOrder is open to all (including guests for checkout)
  public shared ({ caller }) func createOrder(order : ShopOrder) : async () {
    orders.add(order.id, order);
  };

  // Public Queries — product catalog is open to all
  public query func getProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query func getProduct(productId : Text) : async Product {
    getProductByIdInternal(productId);
  };

  // getOrders — admin only (admin view of all orders)
  public query ({ caller }) func getOrders() : async [ShopOrder] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray().sort();
  };

  // getOrder — open to all (needed for order confirmation page after checkout)
  public query func getOrder(orderId : Text) : async ShopOrder {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) { order };
    };
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save their profile");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // Seed Function with 9 Products and Idempotence — Admin only
  public shared ({ caller }) func seedProducts() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed products");
    };

    let seededProducts : [Product] = [
      // 1. Necklace - Gold Fill
      {
        id = "n1";
        title = "18K Gold-Fill Initial Tag Necklace";
        description = "Elegant 18K gold-fill necklace with custom initial engraving. Choose from multiple chain lengths.";
        price = 68;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 20), (#sterling_silver, 15), (#rose_gold_plated, 10)];
        personalizationOptions = {
          engravingText = true;
          monogram = false;
          birthstone = false;
          chainLength = true;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #necklace;
        image = "n1";
      },
      // 2. Necklace
      {
        id = "n2";
        title = "Dainty Bar Nameplate Necklace";
        description = "Minimalist bar necklace, customizable with names or a phrase. Available in all finishes.";
        price = 72;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 18), (#sterling_silver, 12), (#rose_gold_plated, 8)];
        personalizationOptions = {
          engravingText = true;
          monogram = true;
          birthstone = false;
          chainLength = true;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #necklace;
        image = "n2";
      },
      // 3. Necklace - Layered
      {
        id = "n3";
        title = "Layered Chain Choker";
        description = "Trendy layered chain choker, perfect for stacking. Choose your preferred material.";
        price = 58;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 16), (#sterling_silver, 10), (#rose_gold_plated, 6)];
        personalizationOptions = {
          engravingText = false;
          monogram = false;
          birthstone = false;
          chainLength = true;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #necklace;
        image = "n3";
      },
      // 4. Ring - Engraving
      {
        id = "r1";
        title = "Sterling Silver Stacking Ring with Engraving";
        description = "Simple sterling silver ring, perfect for stacking. Custom engraving available.";
        price = 48;
        materialVariants = [#sterling_silver, #gold_fill, #rose_gold_plated];
        inventoryPerVariant = [(#sterling_silver, 30), (#gold_fill, 20), (#rose_gold_plated, 12)];
        personalizationOptions = {
          engravingText = true;
          monogram = false;
          birthstone = false;
          chainLength = false;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #ring;
        image = "r1";
      },
      // 5. Ring - Signet
      {
        id = "r2";
        title = "Thin Band Signet Ring";
        description = "Delicate signet ring, available in all finishes. Add a monogram or symbol.";
        price = 52;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 22), (#sterling_silver, 18), (#rose_gold_plated, 10)];
        personalizationOptions = {
          engravingText = true;
          monogram = true;
          birthstone = false;
          chainLength = false;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #ring;
        image = "r2";
      },
      // 6. Ring - Open Circle
      {
        id = "r3";
        title = "Open Circle Midi Ring";
        description = "Minimalist open circle ring, great for midi styling. Custom size options.";
        price = 38;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 25), (#sterling_silver, 14), (#rose_gold_plated, 9)];
        personalizationOptions = {
          engravingText = false;
          monogram = false;
          birthstone = false;
          chainLength = false;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #ring;
        image = "r3";
      },
      // 7. Bracelet - Birthstone Bar
      {
        id = "b1";
        title = "Rose Gold Birthstone Bar Bracelet";
        description = "Rose gold-plated bracelet with customizable birthstone charms and engravable bar.";
        price = 78;
        materialVariants = [#rose_gold_plated, #gold_fill, #sterling_silver];
        inventoryPerVariant = [(#rose_gold_plated, 14), (#gold_fill, 8), (#sterling_silver, 5)];
        personalizationOptions = {
          engravingText = true;
          monogram = true;
          birthstone = true;
          chainLength = false;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #bracelet;
        image = "b1";
      },
      // 8. Bracelet - Delicate Chain
      {
        id = "b2";
        title = "Delicate Chain Charm Bracelet";
        description = "Minimalist chain bracelet with various charm options. Adjustable length.";
        price = 65;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 17), (#sterling_silver, 11), (#rose_gold_plated, 7)];
        personalizationOptions = {
          engravingText = false;
          monogram = false;
          birthstone = true;
          chainLength = false;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #bracelet;
        image = "b2";
      },
      // 9. Bracelet - Cuff
      {
        id = "b3";
        title = "Engraved Cuff Bracelet";
        description = "Classic cuff bracelet that can be engraved with special messages. Three finishes available.";
        price = 82;
        materialVariants = [#gold_fill, #sterling_silver, #rose_gold_plated];
        inventoryPerVariant = [(#gold_fill, 13), (#sterling_silver, 10), (#rose_gold_plated, 7)];
        personalizationOptions = {
          engravingText = true;
          monogram = true;
          birthstone = false;
          chainLength = false;
        };
        leadTimeLabel = "Made to order — ships in 5–7 business days";
        category = #bracelet;
        image = "b3";
      },
    ];

    for (product in seededProducts.values()) {
      // Idempotent: only add if not already present
      if (products.get(product.id) == null) {
        products.add(product.id, product);
      };
    };
  };
};
