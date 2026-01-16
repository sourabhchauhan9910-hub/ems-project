import { addDoc, collection, doc, getDocs, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../../../config/firebase-config";

// Get employee collection reference from db
const employeeCollectionRef = collection(db, "Employees")

// Get all the employees
const getEmployees = () => {
    const employeeList = getDocs(employeeCollectionRef)
    return employeeList;
}

// this method is used to get single employee
const getEmployee = (id) => {
    const employeeDoc = doc(db, "Employees", id)
    return employeeDoc
}

// add an employee
const addEmployee = (newEmp) => {
    return addDoc(employeeCollectionRef, newEmp)
}

// update an employee 
const updateEmployee = (id, employeeUpdates) => {
    const employeeDoc = doc(db, "Employees", id)
    return updateDoc(employeeDoc, employeeUpdates)
}

// delete an employee
const deleteEmployee = (id) => {
    const employeeDoc = doc(db, "Employees", id)
    return deleteDoc(employeeDoc)
}

const CRUD_OP = {
    getEmployees,
    getEmployee,
    addEmployee,
    updateEmployee, deleteEmployee
}
export default CRUD_OP;