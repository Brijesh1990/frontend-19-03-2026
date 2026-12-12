import React,{useState,useRef, useEffect} from 'react'
import SidebarApp from './SidebarApp'
import HeaderApp from './HeaderApp'
import axios from 'axios'
import { ToastContainer, toast , Bounce} from 'react-toastify';

export default function AddEmployee() {
// useState
const[data,setData]=useState("");
// use useRef to stored all input data via ref attributes 
const empname=useRef("");
const empage=useRef("");
const empmobile=useRef("");
const empsalary=useRef("");
const empaddress=useRef("");
// create a formHandling function for add data
const addEmployee=(e)=>{
e.preventDefault();
var insertData={

empname:empname.current.value,
empage:empage.current.value,
empmobile:empmobile.current.value,
empsalary:empsalary.current.value,
empaddress:empaddress.current.value,

} 
// call api to add data 
axios.post(`http://localhost:8000/add-employee`,insertData).then((response)=>{
// pass a message via Swal of add data successfully
// Swal.fire({
// title: "Thanks!",
// text: "Your task successfully Added!",
// icon: "success"
// });

// pass massage via reactToast 

toast('✅  Your Employee  successfully Added!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,   
});

})
e.target.reset();

}

// manage all employee data 

useEffect(()=>{
// fetch data via axios 
axios.get(`http://localhost:8000/add-employee`).then((resposnse)=>{
setData(resposnse.data);
})

},[data]);

return (
<>
<div className="admin-layout">
{/* sidebar here */}
<SidebarApp />
<div className="main-area">
{/* header here */}
<HeaderApp />
<main className="content-area">
<div className="page-heading d-flex flex-wrap justify-content-between align-items-center gap-3">
<div>
<span className="eyebrow"> </span>
<h1>Add Employee</h1>
<ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
<p>Create, assign and track all your team's tasks.</p>
</div>
{/* add employee form */}

<div className="card shadow-sm border-0 mt-4">
  <div className="card-header bg-white py-3">
    <h5 className="mb-0">Employee Details</h5>
  </div>

  <div className="card-body">
    <form method='post' onSubmit={addEmployee}>
      <div className="row g-3">

        {/* Employee Name */}
        <div className="col-md-6">
          <label className="form-label">Employee Name</label>
          <input
            type="text" ref={empname}
            className="form-control"
            placeholder="Enter employee name"
            required
          />
        </div>

        {/* Age */}
        <div className="col-md-6">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control" ref={empage}
            placeholder="Enter age"
            min="18"
            required
          />
        </div>

        {/* Salary */}
        <div className="col-md-6">
          <label className="form-label">Salary</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter salary" ref={empsalary}
            min="0"
            required
          />
        </div>

        {/* Mobile */}
        <div className="col-md-6">
          <label className="form-label">Mobile Number</label>
          <input
            type="tel"
            className="form-control"
            placeholder="Enter mobile number" ref={empmobile}
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />
        </div>

        {/* Address */}
        <div className="col-12">
          <label className="form-label">Address</label>
          <textarea
            className="form-control" ref={empaddress}
            rows="3"
            placeholder="Enter employee address"
            required
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="col-12 d-flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary px-4">
            Add Employee
          </button>

          <button type="reset" className="btn btn-outline-secondary px-4">
            Reset
          </button>
        </div>

      </div>
    </form>
  </div>
</div>

{/* manage all employee */}

 <div className="card-body">

          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Employee Name</th>
                  <th>Age</th>
                  <th>Salary</th>
                  <th>Mobile</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data.length > 0 ? (
                  data.map((emp, index) => (
                    <tr key={emp.id}>
                      <td>{index + 1}</td>
                      <td>{emp.empname}</td>
                      <td>{emp.empage}</td>
                      <td>₹{emp.empsalary}</td>
                      <td>{emp.empmobile}</td>
                      <td>{emp.empaddress}</td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-warning"
                            onClick={() => handleEdit(emp)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(emp.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>
      </div>


</main>
</div>
</div>
<div className="sidebar-backdrop" id="sidebarBackdrop" />
</>
)
}
