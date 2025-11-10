interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}



const student1: Student = { firstName: "Nana", lastName: "Kwame", age: 22, location: "Accra" };
const student2: Student = { firstName: "Ama", lastName: "Mensah", age: 21, location: "Kumasi" };
const studentsList: Student[] = [student1, student2];

const table: HTMLTableElement = document.createElement("table");

const headerRow: HTMLTableRowElement = document.createElement("tr");
["First Name", "Location"].forEach(text => {
  const th = document.createElement("th");
  th.textContent = text;
  headerRow.appendChild(th);
});
table.appendChild(headerRow);

studentsList.forEach(student => {
  const row = document.createElement("tr");
  const firstNameCell = document.createElement("td");
  firstNameCell.textContent = student.firstName;
  const locationCell = document.createElement("td");
  locationCell.textContent = student.location;
  row.appendChild(firstNameCell);
  row.appendChild(locationCell);
  table.appendChild(row);
});

document.body.appendChild(table);

