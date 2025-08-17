enum LoginError {
  Unauthorized = "unauthorized",
  NoUser = "nouser",
  WrongCredentials = "wrongcredentials",
  Internal = "internal",
}

const printErrorMsg = (error: LoginError) => {
  if (error == LoginError.Unauthorized) {
    console.log("User Unauthorized");
  } else if (error == LoginError.NoUser) {
    console.log("User Not Found");
  } else if (error == LoginError.WrongCredentials) {
    console.log("Wrong Username/Password");
  } else {
    console.log("Internal Error.");
  }
};

printErrorMsg(LoginError.Internal);
