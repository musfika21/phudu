import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import DetailsCard from '../components/DetailsCard';

const DoctorDetails = () => {

    const detailsData = useLoaderData();
    // console.log(detailsData)
    const params = useParams();
    // console.log(params)

    const doctor = detailsData.find((doc) => doc.id === params.id);

    // console.log(doctor)
    return (
        <>
            <div className='bg-white py-15 rounded-2xl mb-10'>
                <h3 className='text-5xl text-center font-bold mb-5 text-[#0F0F0F]'>Doctor's Profile Details</h3>
                <p className='text-[#0F0F0FAA] w-4/5 mx-auto text-center pb-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            </div>
            <DetailsCard 
                doctor = {doctor}
            />
        </>
    );
};

export default DoctorDetails;







// import React from 'react';
// import { useLoaderData, useParams } from 'react-router';

// const DoctorDetails = () => {
//     const detailsData = useLoaderData();
//     const params = useParams();

//     // Find the doctor object where the id matches params.id
//     const doctor = detailsData.find((doc) => doc.id === params.id);

//     // Log for debugging
//     console.log('Params:', params);
//     console.log('Details Data:', detailsData);
//     console.log('Selected Doctor:', doctor);

//     // Handle case where doctor is not found
//     if (!doctor) {
//         return (
//             <div className="bg-white py-15 rounded-2xl">
//                 <h3 className="text-5xl text-center font-bold mb-5 text-[#0F0F0F]">
//                     Doctor Not Found
//                 </h3>
//                 <p className="text-[#0F0F0FAA] w-4/5 mx-auto text-center pb-5">
//                     No doctor found with the provided ID.
//                 </p>
//             </div>
//         );
//     }

//     return (
//         <div className="bg-white py-15 rounded-2xl">
//             <h3 className="text-5xl text-center font-bold mb-5 text-[#0F0F0F]">
//                 Doctor's Profile Details
//             </h3>
//             <p className="text-[#0F0F0FAA] w-4/5 mx-auto text-center pb-5">
//                 Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
//             </p>
//             <div className="w-4/5 mx-auto">
//                 <h4 className="text-2xl font-semibold">{doctor.name}</h4>
//                 <p className="text-lg">Specialty: {doctor.specialty}</p>
//                 <p className="text-lg">Experience: {doctor.experience} years</p>
//                 <p className="text-lg">Location: {doctor.location}</p>
//                 {/* Add more fields as needed */}
//             </div>
//         </div>
//     );
// };

// export default DoctorDetails;