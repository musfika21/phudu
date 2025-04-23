import { toast } from 'react-toastify';

export const getBookings = () => {
    const bookings = localStorage.getItem('my-bookings')
    if (bookings) return JSON.parse(bookings);
    return [];
}

export const addBooking = (booking, name) => {
    const bookedItems = getBookings();

    const isExist = bookedItems.find((b) => b.id === booking.id)
    if (isExist) {
        return toast.error(`You have already booked ${name}`);
    } else {
        toast.success(`Booking Appointment with ${name} added successfully`)
        bookedItems.push(booking);
    }


    localStorage.setItem('my-bookings', JSON.stringify(bookedItems))
}


export const cancelBooking = (id) => {
    const bookedItems = getBookings();
    const remainingBookings = bookedItems.filter((b) => b.id !== id);

    localStorage.setItem('my-bookings', JSON.stringify(remainingBookings));
}