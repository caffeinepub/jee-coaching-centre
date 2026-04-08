import Common "common";

module {
  public type Timestamp = Common.Timestamp;

  public type Class = {
    #class11;
    #class12;
    #dropper;
  };

  public type CourseInterest = {
    #jeeMain;
    #jeeAdvanced;
    #jeeFoundation;
  };

  public type InquiryInput = {
    fullName : Text;
    email : Text;
    phone : Text;
    class_ : Class;
    courseInterest : CourseInterest;
    message : Text;
  };

  public type Inquiry = {
    id : Nat;
    fullName : Text;
    email : Text;
    phone : Text;
    class_ : Class;
    courseInterest : CourseInterest;
    message : Text;
    submittedAt : Timestamp;
  };
};
