import * as XLSX from 'xlsx';

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

const data = [
    { NAME: 'John Doe', 'MOBILE NO.': '1234567890', DOB: today }, // Birthday today
    { NAME: 'Jane Smith', 'MOBILE NO.': '9876543210', DOB: tomorrow }, // Birthday tomorrow
    { NAME: 'Alice Johnson', 'MOBILE NO.': '5555555555', DOB: '1990-01-01' } // Birthday past
];

const ws = XLSX.utils.json_to_sheet(data);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Students");

XLSX.writeFile(wb, "sample_students.xlsx");
console.log("sample_students.xlsx created!");
