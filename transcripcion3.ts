//interfaces en typescript

interface IEmployee {
    empCode: number;
    empName: string;
    getSalary:( n : number)=> number;
    getManagerName( y : number): string;  
}


interface KeyPair {
    key: number;
    value: string;
}
let kv1: KeyPair = { key: 1, value: "Steve" };
let kv2: KeyPair = { key: 1, val: "Steve" }; 
let kv3: KeyPair = { k: 1, value: 100 };


interface KeyValueProcessor {
    (key: number, value: string): void;
};

function addKeyValue(key: number, value: string): void {
    console.log('addKeyValue: key = ' + key + ', value = ' + value );
}

function updateKeyValue(key: number, value: string): void {
    console.log('updateKeyValue: key = ' + key + ', value = ' + value );
}
let kvp: KeyValueProcessor = addKeyValue;
kvp(1, "Bill");

kvpv= updateKeyValue;
kvp(2, "Steve");


interface NumList {
    [index: number]: number;
}

let numArr: NumList= [1, 2, 3];
numArr[0];
numArr[1];

interface IStringList {
    [index: string]: string;
}

let strArr: IStringList = {};
strArr["JS"] = "JavaScript";
strArr["TS"] = "TypeScript";

interface Imployee {
    empCode: number;
    empName: string;
    empDept?: string;
}

let empObj1: Imployee = {
    empCode: 1,
    empName: "Steve"
};

let empObj2:IEmployee = {
    empCode: 1,
    empName: "Bill",
    empDept: "IT"
};
 
interface Citizen {
    name: string;
    readonly ssn: number;
}
let personObj: Citizen = { ssn: 11055444, name: "James bond" }
personObj.name = "Steve Smith";
personObj.ssn = 12345678;
 
interface IPerson {
    name: string;
    gender: string;
}   
interface IEmployee extends IPerson {
    empCode: number;
}
let empObj: IEmployee = {
    empCode: 1,
    name: "Bill",
    gender: "Male"
}

interface IEmployee {
    empCode: number;
    empName: string;
    getSalary:(empCode: number)=>number;
}
class Employee implements IEmployee {
    empCode: number;
    name: string;
    constructor(code: number, name: string) {
        this.empCode = code;
        this.name = name;
    }
    getSalary(empCode: number): number {
        return 20000;
    }
}
getSalary(empCode: number): number {
        return 20000;
    }   
}   


let emp = new Employee(1, "Steve");