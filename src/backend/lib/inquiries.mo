import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/inquiries";

module {
  public type Inquiry = Types.Inquiry;
  public type InquiryInput = Types.InquiryInput;

  public func submit(
    inquiries : List.List<Inquiry>,
    nextId : Nat,
    input : InquiryInput,
  ) : Inquiry {
    Runtime.trap("not implemented");
  };

  public func list(inquiries : List.List<Inquiry>) : [Inquiry] {
    Runtime.trap("not implemented");
  };
};
