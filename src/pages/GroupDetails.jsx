import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const GroupDetails = () => {
    const groupData = useLoaderData()
    const { _id, groupName, category, description, location, members, date, image, name, email } = groupData;
    const currentDate = new Date();
    const groupStartDate = new Date(date);
    const isActive = currentDate <= groupStartDate;
    const handleJoinGroup = () => {
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Group Joined Successfully",
            showConfirmButton: false,
            timer: 1500
        });
    }
    // console.log(groupData)
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure className="px-10 pt-10">
                <img
                    src={image}
                    alt="Shoes"
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="text-xl md:text-2xl font-bold">{groupName}</h2>
                <p>{description}</p>
                <p><span className='font-bold'>Category:</span> {category}</p>
                <p><span className='font-bold'>Meeting Location:</span> {location}</p>
                <p><span className='font-bold'>Max-Members:</span> {members}</p>
                <p><span className='font-bold'>Start-Date:</span> {date}</p>
                <p><span className='font-bold'>Admin:</span> {name}</p>
                <p><span className='font-bold'>Contact-email:</span> {email}</p>
                <div className="card-actions">
                    {
                        (isActive) ? (
                            <button onClick={handleJoinGroup} className="btn btn-primary">Join Group</button>
                        ) : (
                            <p className='text-red-500 font-semibold mt-5'>This group is no longer active</p>
                        )
                    }
                </div>
            </div>
        </div>
    );
};

export default GroupDetails;