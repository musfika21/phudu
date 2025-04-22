import { toast } from 'react-toastify';

export const getBookings = () =>{
    const bookings = localStorage.getItem('my-bookings')
    if(bookings) return JSON.parse(bookings);
    return [];
}

export const addBooking = (booking) =>{
    const bookedItems = getBookings();

    const isExist = bookedItems.find((b) => b.id === booking.id)
    if(isExist){
        return toast.error('already booked')
    } else{
        toast.success(`booking appointment added successfully`)
        bookedItems.push(booking);
    }
    

    localStorage.setItem('my-bookings', JSON.stringify(bookedItems))
}