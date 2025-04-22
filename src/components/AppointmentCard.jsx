const AppointmentCard = ({ singleBooking, handleCancelBooking }) => {

    const { id, name, education, consultationFee, specialty } = singleBooking;

    return (
        <>
            <div className='bg-white rounded-3xl my-4 p-6'>
                <div className='flex flex-col md:flex-row items-center justify-between'>
                    <div>
                        <h3 className='text-xl font-medium'>{name}</h3>
                        <p className='text-[#0F0F0F99] font-medium my-1'>{education}</p>
                        <p className='text-[#0F0F0F99] font-medium'>{specialty}</p>
                    </div>
                    <p className='text-[#0F0F0F99] font-medium'>Appointment Fee: {consultationFee} Taka + Vat</p>
                </div>

                <div className='border border-[#0F0F0F33] border-dashed my-2 lg:my-3'></div>

                <button
                    onClick={() => handleCancelBooking(id, name)}
                    className='btn border-red-500 bg-white text-red-500 font-medium w-full rounded-3xl hover:text-white hover:bg-red-500'>Cancel Appointment
                </button>
            </div>
        </>
    );
};

export default AppointmentCard;