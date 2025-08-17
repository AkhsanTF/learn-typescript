type IdFieldType = string | number;

const printID = (id: IdFieldType) => {
  console.log("ID: " + id);
};

printID(512571285);
printID("512571285");

interface BusinessPartner {
  name: string;
  credit: number;
}

interface UserIdentity {
  id: number;
  email: string;
}

type Employee = BusinessPartner & UserIdentity;

const signContract = (employee: Employee): void => {
  console.log(
    "Contract signed by : " +
      employee.name +
      " With Email of : " +
      employee.email
  );
};

signContract({
  name: "zakt",
  credit: 800,
  id: 34,
  email: "Zaktemail.com",
});
