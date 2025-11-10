

interface Teacher {
  firstName: string;
  lastName: string;
  location: string;
  fullTimeEmployee: boolean;
}


interface Directors extends Teacher {
  numberOfReports: number;
}
const director1: Directors = {
  firstName: 'Denaries',
  lastName: 'Storm',
  location: 'London',
  fullTimeEmployee: true,
  numberOfReports: 17,
};

console.log(director1);
