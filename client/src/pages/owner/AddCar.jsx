import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/Title'

const AddCar = () => {
  const [image, setImage] = useState(null)
  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: 0,
    location: '',
    description: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // handle submit
  }

  return (
    <div className="max-w-5xl mx-auto p-4 bg-[#0f172a] text-gray-200 min-h-screen">
      <Title
        title="Add New Car"
        subtitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications."
      />

      <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900 shadow-lg rounded-2xl p-6 mt-6">
        {/* Upload Image */}
        <div className="flex flex-col items-center">
          <label htmlFor="car-image" className="cursor-pointer">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt=""
              className="w-40 h-40 object-cover border-2 border-dashed border-gray-600 rounded-xl"
            />
            <input
              type="file"
              id="car-image"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              hidden
            />
          </label>
          <p className="text-sm text-gray-400 mt-2">Upload a picture of your car</p>
        </div>

        {/* Car Info */}
        <div className="grid md:grid-cols-2 gap-4">
          <InputField id="brand" label="Brand" value={car.brand} onChange={(e) => setCar({ ...car, brand: e.target.value })} />
          <InputField id="model" label="Model" value={car.model} onChange={(e) => setCar({ ...car, model: e.target.value })} />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <InputField id="year" label="Year" type="number" value={car.year} onChange={(e) => setCar({ ...car, year: e.target.value })} />
          <InputField id="pricePerDay" label="Price per Day" type="number" value={car.pricePerDay} onChange={(e) => setCar({ ...car, pricePerDay: e.target.value })} />
          <SelectField
            id="category"
            label="Category"
            value={car.category}
            onChange={(e) => setCar({ ...car, category: e.target.value })}
            options={['SUV', 'Sedan', 'Hatchback', 'Convertible']}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <SelectField
            id="transmission"
            label="Transmission"
            value={car.transmission}
            onChange={(e) => setCar({ ...car, transmission: e.target.value })}
            options={['Automatic', 'Manual']}
          />
          <SelectField
            id="fuel_type"
            label="Fuel Type"
            value={car.fuel_type}
            onChange={(e) => setCar({ ...car, fuel_type: e.target.value })}
            options={['Petrol', 'Diesel', 'Electric']}
          />
          <InputField id="seating_capacity" label="Seating Capacity" type="number" value={car.seating_capacity} onChange={(e) => setCar({ ...car, seating_capacity: e.target.value })} />
        </div>

        <SelectField
          id="location"
          label="Location"
          value={car.location}
          onChange={(e) => setCar({ ...car, location: e.target.value })}
          options={['New Delhi', 'Kolkata', 'Bengaluru', 'Hyderabad']}
        />

        <div>
          <label htmlFor="description" className="block font-medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={car.description}
            onChange={(e) => setCar({ ...car, description: e.target.value })}
            required
            rows={4}
            className="w-full bg-gray-800 text-white border border-gray-600 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-xl"
          >
            Add Car
          </button>
          <button
            type="reset"
            onClick={() =>
              setCar({
                brand: '',
                model: '',
                year: 0,
                pricePerDay: 0,
                category: '',
                transmission: '',
                fuel_type: '',
                seating_capacity: 0,
                location: '',
                description: '',
              })
            }
            className="bg-gray-700 hover:bg-gray-600 text-white font-medium px-6 py-2 rounded-xl"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}

// 🧩 Reusable Input Field Component
const InputField = ({ id, label, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={id} className="block font-medium mb-1">
      {label}
    </label>
    <input
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      required
      className="w-full bg-gray-800 text-white border border-gray-600 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
)

// 🧩 Reusable Select Field Component
const SelectField = ({ id, label, value, onChange, options = [] }) => (
  <div>
    <label htmlFor={id} className="block font-medium mb-1">
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={onChange}
      required
      className="w-full bg-gray-800 text-white border border-gray-600 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">Select {label}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
)

export default AddCar
