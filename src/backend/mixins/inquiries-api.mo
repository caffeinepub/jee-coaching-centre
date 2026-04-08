import List "mo:core/List";
import Types "../types/inquiries";
import InquiriesLib "../lib/inquiries";

mixin (inquiries : List.List<Types.Inquiry>, nextInquiryId : Nat) {
  public func submitInquiry(input : Types.InquiryInput) : async Types.Inquiry {
    Runtime.trap("not implemented");
  };

  public query func listInquiries() : async [Types.Inquiry] {
    Runtime.trap("not implemented");
  };
};
