import React, { use, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import { MdDelete } from 'react-icons/md';
import Swal from 'sweetalert2';

const MyGroup = () => {
    const { user } = use(AuthContext)
    // console.log(user.email)
    const groups = useLoaderData();
    const initialMyGroups = groups.filter(group => group.email === user.email);
    // console.log(initialMyGroups)
    const [myGroups, setMyGroups] = useState(initialMyGroups)
    // console.log(myGroups)


    // Group delete handler
    const handleDeleteGroup = (id) => {
        // console.log('delet butn ok', id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            // console.log(result.isConfirmed)
            if (result.isConfirmed) {

                // fetch data to delete the group
                fetch(`https://hobby-hub-server-beige-tau.vercel.app/groups/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: "Group Deleted Successfully",
                                showConfirmButton: false,
                                timer: 1500
                            });
                            const remainingGroups = myGroups.filter(myGroup => myGroup._id !== id);
                            setMyGroups(remainingGroups)
                        }
                        // console.log("after delete", data)
                    })

            }
        });

    }
    return (
            <div>
                <h1 className='text-xl md:text-2xl lg:text-4xl font-bold text-center my-3'>My Groups</h1>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>Group No.</th>
                                <th>Admin Info</th>
                                <th>Group Name</th>
                                <th>Group Description</th>
                                <th>Category</th>
                                <th>Start Date</th>
                            </tr>
                        </thead>
                        <tbody>

                            {
                                myGroups.map((myGroup, index) =>
                                    <tr key={myGroup._id}>
                                        <th>{index + 1}</th>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img
                                                            src={myGroup.image}
                                                            alt="Avatar Tailwind CSS Component" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{myGroup.name}</div>
                                                    <div className="text-sm opacity-50">{myGroup.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className='font-bold'>{myGroup.groupName}</span>
                                            <br />
                                            <span className="badge badge-ghost badge-sm hidden md:flex">{myGroup.description.length > 50 ? myGroup.description.slice(0, 50) + "..." : myGroup.description}</span>
                                        </td>
                                        <td>{myGroup.description.length > 50 ? myGroup.description.slice(0, 50) + "..." : myGroup.description}</td>
                                        <td>{myGroup.category}</td>
                                        <td>{myGroup.date}</td>
                                        <th>
                                            <Link to={`/updateGroup/${myGroup._id}`}>
                                                <button className="btn btn-ghost btn-xs">Update</button>
                                            </Link>
                                        </th>
                                        <th>
                                            <button onClick={() => handleDeleteGroup(myGroup._id)} className="btn btn-ghost btn-xs"><MdDelete size={25}></MdDelete></button>
                                        </th>
                                    </tr>)
                            }

                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    export default MyGroup;