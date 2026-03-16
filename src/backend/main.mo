import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Iter "mo:core/Iter";

actor {
  type ContactInquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    projectType : Text;
    timestamp : Int;
  };

  type PortfolioProject = {
    id : Nat;
    title : Text;
    category : Text;
    location : Text;
    description : Text;
    imageUrl : Text;
  };

  type Testimonial = {
    id : Nat;
    clientName : Text;
    quote : Text;
    project : Text;
    rating : Nat;
    location : Text;
  };

  module ContactInquiry {
    public func compare(a : ContactInquiry, b : ContactInquiry) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  module PortfolioProject {
    public func compare(a : PortfolioProject, b : PortfolioProject) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  module Testimonial {
    public func compare(a : Testimonial, b : Testimonial) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextInquiryId = 5;
  let contactInquiries = Map.empty<Nat, ContactInquiry>();
  let portfolioProjects = Map.empty<Nat, PortfolioProject>();
  let testimonials = Map.empty<Nat, Testimonial>();

  public shared ({ caller }) func submitContactInquiry(
    name : Text,
    email : Text,
    phone : Text,
    message : Text,
    projectType : Text,
  ) : async Nat {
    let inquiry : ContactInquiry = {
      id = nextInquiryId;
      name;
      email;
      phone;
      message;
      projectType;
      timestamp = Time.now();
    };
    contactInquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
    inquiry.id;
  };

  public query ({ caller }) func getAllContactInquiries() : async [ContactInquiry] {
    contactInquiries.values().toArray().sort();
  };

  public query ({ caller }) func getAllPortfolioProjects() : async [PortfolioProject] {
    [
      {
        id = 1;
        title = "Modern Living Room";
        category = "Living Room";
        location = "Delhi";
        description = "Luxury contemporary living space";
        imageUrl = "";
      },
      {
        id = 2;
        title = "Cozy Bedroom";
        category = "Bedroom";
        location = "Gurgaon";
        description = "Elegant bedroom design";
        imageUrl = "";
      },
      {
        id = 3;
        title = "Sleek Kitchen";
        category = "Kitchen";
        location = "Delhi";
        description = "Modern kitchen with premium finishes";
        imageUrl = "";
      },
      {
        id = 4;
        title = "Home Study Retreat";
        category = "Study";
        location = "Gurgaon";
        description = "Functional and stylish study area";
        imageUrl = "";
      },
      {
        id = 5;
        title = "Spa Bathroom";
        category = "Bathroom";
        location = "Delhi";
        description = "Luxurious spa-like bathroom";
        imageUrl = "";
      },
    ].sort();
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    [
      {
        id = 1;
        clientName = "Rohit Malhotra";
        quote = "MADS Creations transformed our home into a true masterpiece of luxury living.";
        project = "Living Room";
        rating = 5;
        location = "Delhi";
      },
      {
        id = 2;
        clientName = "Priya Kapoor";
        quote = "The attention to detail and quality is unmatched. Highly recommend MADS!";
        project = "Bedroom";
        rating = 5;
        location = "Gurgaon";
      },
      {
        id = 3;
        clientName = "Anil Sharma";
        quote = "Professional, creative and truly luxurious results. Our kitchen is amazing.";
        project = "Kitchen";
        rating = 4;
        location = "Delhi";
      },
      {
        id = 4;
        clientName = "Neha Verma";
        quote = "Exceptional experience from start to finish with MADS Creations.";
        project = "Bathroom";
        rating = 5;
        location = "Gurgaon";
      },
    ].sort();
  };
};
