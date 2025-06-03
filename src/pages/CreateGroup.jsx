import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Fade } from 'react-awesome-reveal';

const CreateGroup = () => {
    const { user } = use(AuthContext)
    console.log(user)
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
            <div className='my-10'>
                <h1 className='text-xl md:text-2xl text-green-600 text-center font-bold my-5'>Create your own group</h1>
                <div className=''>
                    <form className="fieldset bg-base-200 border-base-300 rounded-box border p-6">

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
                                <input type="text" className="input w-full" name='description' placeholder="Enter Your Group Name" />
                            </div>
                            <div>
                                <label className="label">Meeting Location</label>
                                <input type="text" className="input w-full" name='location' placeholder="Enter Your Group Name" />
                            </div>
                            <div>
                                <label className="label">Max members</label>
                                <input type="text" className="input w-full" name='members' placeholder="Enter Your Group Name" />
                            </div>
                            <div>
                                <label className="label">Start Date</label>
                                <input type="text" className="input w-full" name='date' placeholder="Enter Your Group Name" />
                            </div>
                            <div>
                                <label className="label">Image URL</label>
                                <input type="url" className="input w-full" name='image' placeholder="Enter Your Group Name" />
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