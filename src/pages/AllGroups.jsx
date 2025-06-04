import React from 'react';
import { useLoaderData } from 'react-router';
import Row from '../components/Row/Row';

const AllGroups = () => {
    const groups = useLoaderData()

    return (
        <div>
            <h1 className='text-xl md:text-2xl lg:text-4xl font-bold text-center my-3'>See All Groups Here</h1>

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
                            groups.map((group,index) => <Row key={group._id} group={group} index={index}></Row>)
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllGroups;