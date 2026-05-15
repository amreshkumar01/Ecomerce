 import React, { useState } from 'react'

function ListMenu() {

  const [data, setData] = useState([])
  const [editId, setEditId] = useState(null)

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    mobile: "",
    price: "",
    quantity: "",
    date: ""
  })

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // SUBMIT (CREATE + UPDATE)
  const handleSubmit = (e) => {
    e.preventDefault()

    if (editId !== null) {
      const updated = data.map((item, index) =>
        index === editId ? form : item
      )
      setData(updated)
      setEditId(null)
    } else {
      setData([...data, form])
    }

    setForm({
      name: "",
      email: "",
      address: "",
      mobile: "",
      price: "",
      quantity: "",
      date: ""
    })
  }

  // EDIT
  const handleEdit = (index) => {
    setForm(data[index])
    setEditId(index)
  }

  // DELETE
  const handleDelete = (index) => {
    setData(data.filter((_, i) => i !== index))
  }

  return (
    <>
      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mb-8"
      >
        <h2 className="text-2xl font-semibold text-blue-600 mb-4 text-center">
          Add Product
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="name" value={form.name} onChange={handleChange}
            placeholder="Name" required className="border p-2 rounded" />

          <input name="email" value={form.email} onChange={handleChange}
            placeholder="Email" required className="border p-2 rounded" />

          <textarea name="address" value={form.address} onChange={handleChange}
            placeholder="Address" className="border p-2 rounded col-span-2" />

          <input name="mobile" value={form.mobile} onChange={handleChange}
            placeholder="Mobile" className="border p-2 rounded" />

          <input name="price" value={form.price} onChange={handleChange}
            placeholder="Price" className="border p-2 rounded" />

          <input name="quantity" value={form.quantity} onChange={handleChange}
            placeholder="Quantity" className="border p-2 rounded" />

          <input type="date" name="date" value={form.date}
            onChange={handleChange} className="border p-2 rounded" />
        </div>

        <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded block mx-auto">
          {editId !== null ? "Update" : "Submit"}
        </button>
      </form>

      {/* TABLE */}
      <div className="flex justify-center bg-gray-100 w-full">
        <div className="overflow-x-auto bg-white border shadow-lg rounded-lg">
          <table className="min-w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2">Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Mobile</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={index} className="text-center border-t">
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.address}</td>
                  <td>{item.mobile}</td>
                  <td>{item.price}</td>
                  <td>{item.quantity}</td>
                  <td>{item.date}</td>
                  <td className="space-x-2">
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-yellow-400 px-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default ListMenu
