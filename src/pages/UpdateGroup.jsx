import React from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';

const UpdateGroup = () => {
    // const {user}=use(AuthContext)
    const groupData = useLoaderData()
    // console.log(groupData)
    const handleUpdateGroup = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedGroup = Object.fromEntries(formData.entries())
        // console.log('update butoon ok', updatedGroup)



        // update data
        fetch(`https://hobby-hub-server-beige-tau.vercel.app/groups/${groupData._id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedGroup),
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Group Updates Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                // console.log('data after update', data)
            })
    }
    return (
        <div className='my-10'>
            <h1 className='text-xl md:text-2xl text-green-600 text-center font-bold my-5'>Create your own group</h1>
            <div className=''>
                <form onSubmit={handleUpdateGroup} className="fieldset bg-base-200 border-base-300 rounded-box border p-6">

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                        <div>
                            <label className="label">Group Name</label>
                            <input type="text" className="input w-full" name='groupName' defaultValue={groupData.groupName} placeholder="Enter Your Group Name" />
                        </div>
                        <div>
                            <label className="label">Category</label>
                            <select defaultValue={groupData.category} name='category' className="select w-full">
                                <option disabled={true}>Select A Category</option>
                                <option>Drawing & Painting</option>
                                <option>Photography</option>
                                <option>Video Gaming</option>
                                <option>Fishing</option>
                                <option>Running</option>
                                <option>Cooking</option>
                                <option>Reading</option>
                                <option>Writing</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Description</label>
                            <input type="text" className="input w-full" name='description' defaultValue={groupData.description} placeholder="Drescribes your group" />
                        </div>
                        <div>
                            <label className="label">Meeting Location</label>
                            <input type="text" className="input w-full" name='location' defaultValue={groupData.location} placeholder="Enter Location or online meeting link" />
                        </div>
                        <div>
                            <label className="label">Max members</label>
                            <input type="text" className="input w-full" name='members' defaultValue={groupData.members} placeholder="Max Members?" />
                        </div>
                        <div>
                            <label className="label">Start Date</label>
                            <input type="date" className="input w-full" name='date' defaultValue={groupData.date} placeholder="Enter Starting Date" />
                        </div>
                        <div>
                            <label className="label">Image URL</label>
                            <input type="url" className="input w-full" name='image' defaultValue={groupData.image} placeholder="Image URL" />
                        </div>
                        <div>
                            <label className="label">User Name</label>
                            <input type="text" className="input w-full" name='name' value={groupData.name} readOnly placeholder="Enter Your Group Name" />
                        </div>
                        <div>
                            <label className="label">User Email</label>
                            <input type="email" className="input w-full" name='email' value={groupData.email} readOnly placeholder="Enter Your Group Name" />
                        </div>
                    </div>
                    <input type="submit" className='btn btn-soft btn-primary w-full' value="Update Group" />
                </form>
            </div>
        </div>
    );
};

export default UpdateGroup;