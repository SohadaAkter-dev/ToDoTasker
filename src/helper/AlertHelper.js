import Swal from 'sweetalert2';
import { deleteTodo, updateTodo } from '../API/Api';
// delete
export function deleteAlert(id){
 return Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) { 
    return deleteTodo(id)
    .then((result)=>{
        return result
    })
    }
  });
}   

// update
export function updateAlert(id,status){ 
 return Swal.fire({
    title: "Update Status", 
    input: "select",
   inputOptions:  {
    new: "New",
    progress: "Progress",
    completed: "Completed",
    canceled: "Canceled"
   },
    inputValue: status,
    showCancelButton: true,
    inputPlaceholder: "Select a option", 
  }).then((result) => {
    if (result.isConfirmed) { 
    return updateTodo(id,result.value)
    .then((result)=>{
        return result
    })  
    }
  });
}   
