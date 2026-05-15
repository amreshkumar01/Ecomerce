import reservationModels from "../models/reservationModels.js"

/**
 * CREATE RESERVATION
 */
const createReservation = async (req, res) => {
  try {
    const { name, email, phone, date, time, guests } = req.body

    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      })
    }

    const newReservation = new reservationModels({
      name,
      email,
      phone,
      date,
      time,
      guests
    })

    await newReservation.save()

    res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      reservation: newReservation
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      message: "Failed to create reservation",
      error: error.message
    })
  }
}

/**
 * GET ALL RESERVATIONS
 */
const getAllReservation = async (req, res) => {
  try {
    const reservations = await reservationModels.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: reservations.length,
      reservations
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch reservations",
      error: error.message
    })
  }
}

/**
 * DELETE RESERVATION
 */
const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params

    const reservation = await reservationModels.findByIdAndDelete(id)

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Reservation deleted successfully"
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete reservation",
      error: error.message
    })
  }
}

export { createReservation, getAllReservation, deleteReservation }
