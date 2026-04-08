import List "mo:core/List";
import Types "types/inquiries";
import InquiriesMixin "mixins/inquiries-api";

actor {
  let inquiries = List.empty<Types.Inquiry>();
  var nextInquiryId : Nat = 0;

  include InquiriesMixin(inquiries, nextInquiryId);
};
