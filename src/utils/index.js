import { toast } from 'react-toastify';

export const getBookings = () => {
    const bookings = localStorage.getItem('my-bookings')
    if (bookings) return JSON.parse(bookings);
    return [];
}

export const addBooking = (booking) => {
    const bookedItems = getBookings();

    const isExist = bookedItems.find((b) => b.id === booking.id)
    if (isExist) {
        return toast.error('You already booked this');
    } else {
        toast.success(`booking appointment added successfully`)
        bookedItems.push(booking);
    }


    localStorage.setItem('my-bookings', JSON.stringify(bookedItems))
}


export const cancelBooking = (id) => {
    const bookedItems = getBookings();
    const remainingBookings = bookedItems.filter((b) => b.id !== id);

    localStorage.setItem('my-bookings', JSON.stringify(remainingBookings));
}