import React, { useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function App() {
  const phoneName = useRef();
  const phonePrice = useRef();
  const phoneQyt = useRef();

  const [indexOfEdits, setindexOfEdits] = useState(null);

  const [phones, setPhones] = useState([
    { name: "Iphone 12 pro", price: 300, qyt: 5 },
    { name: "Iphone 13 pro max", price: 350, qyt: 3 },
    { name: "Iphone 14", price: 600, qyt: 9 },
    { name: "Iphone 15 pro", price: 800, qyt: 4 },
    { name: "Iphone 16 pro max", price: 1000, qyt: 6 },
  ]);

  const addNewPhones = () => {
    let newPhone = {
      name: phoneName.current.value,
      price: +phonePrice.current.value,
      qyt: +phoneQyt.current.value,
    };
    let copy = [...phones];
    copy.push(newPhone);
    toast.success("Phone Added Succefully!!!");
    setPhones(copy);
    document.getElementById("my_modal_2").close();
    phoneName.current.value = " ";
    phonePrice.current.value = " ";
    phoneQyt.current.value = " ";
  };

  const removePhone = (index) => {
    let Acception = confirm("Are you sure about deleting this phone?");
    if (Acception == true) {
      let copy = [...phones];
      copy.splice(index, 1);
      setPhones(copy);
    }
  };

  const saveUpdates = () => {
    let copy = [...phones];
    let newPhone = {
      name: phoneName.current.value,
      price: +phonePrice.current.value,
      qyt: +phoneQyt.current.value,
    };
    copy[indexOfEdits] = newPhone;
    setindexOfEdits(copy);
    document.getElementById("Editting").close();
  };

  return (
    <div className="w-full h-dvh flex flex-col gap-3 items-center  p-4">
      <Toaster />

      {/* EDITING MODAL */}
      <dialog id="Editting" className="modal">
        <div className="modal-box flex flex-col gap-4 items-center">
          <h3 className="font-bold text-lg">Editing Form</h3>
          <input
            ref={phoneName}
            className="input"
            type="text"
            placeholder=" Name Edtion"
          />
          <input
            ref={phonePrice}
            className="input"
            type="number"
            placeholder=" Price Edtion"
          />
          <input
            ref={phoneQyt}
            className="input"
            type="number"
            placeholder=" Qyt Edtion"
          />
          <button
            onClick={saveUpdates}
            className="btn btn-warning text-white w-1/4 rounded-es-3xl rounded-se-3xl"
          >
            Save Edits
          </button>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
      
       {/* ADDING NEW PHONE MODAL  */}
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box flex flex-col gap-4 items-center">
          <h3 className="font-bold text-lg">Adding Form</h3>
          <input
            ref={phoneName}
            className="input"
            type="text"
            placeholder="Enter New Phone Name"
          />
          <input
            ref={phonePrice}
            className="input"
            type="number"
            placeholder="Enter New Phone Price"
          />
          <input
            ref={phoneQyt}
            className="input"
            type="number"
            placeholder="Enter New Phone Qyt"
          />
          <button
            onClick={addNewPhones}
            className="btn btn-primary text-white w-1/4 rounded-es-3xl rounded-se-3xl"
          >
            {" "}
            Save Data
          </button>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>



      <button
        onClick={() => document.getElementById("my_modal_2").showModal()}
        className="btn btn-info w-1/4 rounded-es-3xl rounded-se-3xl  text-white p-6"
      >
        Add New Phone
      </button>




      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Phone Name</th>
            <th>Phone Price</th>
            <th>Phone Qyt</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {phones.map((el, index) => {
            return (
              <tr key={index}>
                <th>{index + 1}</th>
                <th>{el.name}</th>
                <th>{el.price}</th>
                <th>{el.qyt}</th>
                <th>{el.qyt * el.price}</th>
                <th className="flex gap-2 ">
                  <button
                    onClick={() => {
                      removePhone(index);
                    }}
                    className="btn btn-error rounded-3xl text-white"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      let phone = phones[index];
                      phoneName.current.value = phone.name;
                      phonePrice.current.value = phone.price;
                      phoneQyt.current.value = phone.qyt;
                      document.getElementById("Editting").showModal();
                      setindexOfEdits(index);
                    }}
                    className="btn btn-warning p-5 rounded-3xl text-white"
                  >
                    Edit
                  </button>
                </th>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
