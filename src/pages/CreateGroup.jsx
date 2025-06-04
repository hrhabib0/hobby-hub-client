import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Fade } from 'react-awesome-reveal';
import Swal from 'sweetalert2';
import { Typewriter } from 'react-simple-typewriter';

const CreateGroup = () => {
    const { user } = use(AuthContext)
    // console.log(user)
    const handleCreateGroup = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newGroup = Object.fromEntries(formData.entries());
        // console.log('new group is: ', newGroup)


        // send group data to database
        fetch('https://hobby-hub-server-beige-tau.vercel.app/groups', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newGroup),
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Group Created Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    form.reset();
                }
                // console.log('data after create group', data);
            })
    }
    return (
        // <div className='my-10'>
        //     <h1 className='text-xl md:text-2xl text-green-600 text-center font-bold my-5'>Create your own group</h1>
        //     <div className=''> 
        //         <form className="fieldset bg-base-200 border-base-300 rounded-box border p-6">

        //             <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        //                 <div>
        //                     <label className="label">Group Name</label>
        //                     <input type="text" className="input w-full" name='groupName' placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">Category</label>
        //                     <select defaultValue="Select A Category" name='category' className="select w-full">
        //                         <option disabled={true}>Select A Category</option>
        //                         <option>Drawing & Painting</option>
        //                         <option>Photography</option>
        //                         <option>Video Gaming</option>
        //                         <option>Fishing</option>
        //                         <option>Running</option>
        //                         <option>Cooking</option>
        //                         <option>Reading</option>
        //                         <option>Writing</option>
        //                     </select>
        //                 </div>
        //                 <div>
        //                     <label className="label">Description</label>
        //                     <input type="text" className="input w-full" name='description' placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">Meeting Location</label>
        //                     <input type="text" className="input w-full" name='location' placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">Max members</label>
        //                     <input type="text" className="input w-full" name='members' placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">Start Date</label>
        //                     <input type="text" className="input w-full" name='date' placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">Image URL</label>
        //                     <input type="url" className="input w-full" name='image' placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">User Name</label>
        //                     <input type="text" className="input w-full" name='name' value={user.displayName} readOnly placeholder="Enter Your Group Name" />
        //                 </div>
        //                 <div>
        //                     <label className="label">User Email</label>
        //                     <input type="email" className="input w-full" name='email' value={user.email} readOnly placeholder="Enter Your Group Name" />
        //                 </div>
        //             </div>
        //             <input type="submit" className='btn btn-soft btn-primary w-full' value="Create" />
        //         </form>
        //     </div>
        // </div>
        <Fade direction='left' delay={200}>
            <div className='my-8'>
                {/* <h1 className='text-xl md:text-2xl text-green-600 text-center font-bold my-5'>Create your own group</h1> */}
                <h1 className='text-xl md:text-2xl text-green-600 text-center font-bold my-5'>
                    {' '}
                    <span>
                        {/* Style will be inherited from the parent element */}
                        <Typewriter
                            words={['Create your own group']}
                            loop={5}
                            cursor
                            cursorStyle='|'
                            typeSpeed={60}
                            deleteSpeed={40}
                            delaySpeed={1000}
                            // onLoopDone={handleDone}
                            // onType={handleType}
                        />
                    </span>
                </h1>
                <div className=''>
                    <form onSubmit={handleCreateGroup} className="fieldset bg-base-200 border-base-300 rounded-box border p-6">

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                            <div>
                                <label className="label">Group Name</label>
                                <input type="text" className="input w-full" name='groupName' placeholder="Enter Your Group Name" />
                            </div>
                            <div>
                                <label className="label">Category</label>
                                <select defaultValue="Select A Category" name='category' className="select w-full">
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
                                <input type="text" className="input w-full" name='description' placeholder="Drescribes your group" />
                            </div>
                            <div>
                                <label className="label">Meeting Location</label>
                                <input type="text" className="input w-full" name='location' placeholder="Enter Location or online meeting link" />
                            </div>
                            <div>
                                <label className="label">Max members</label>
                                <input type="text" className="input w-full" name='members' placeholder="Max Members?" />
                            </div>
                            <div>
                                <label className="label">Start Date</label>
                                <input type="date" className="input w-full" name='date' placeholder="Enter Starting Date" />
                            </div>
                            <div>
                                <label className="label">Image URL</label>
                                <input type="url" className="input w-full" name='image' placeholder="Image URL" />
                            </div>
                            <div>
                                <label className="label">User Name</label>
                                <input type="text" className="input w-full" name='name' value={user.displayName} readOnly placeholder="Enter Your Group Name" />
                            </div>
                            <div>
                                <label className="label">User Email</label>
                                <input type="email" className="input w-full" name='email' value={user.email} readOnly placeholder="Enter Your Group Name" />
                            </div>
                        </div>
                        <input type="submit" className='btn btn-soft btn-primary w-full' value="Create" />
                    </form>
                </div>
            </div>
        </Fade>
    );
};

export default CreateGroup;