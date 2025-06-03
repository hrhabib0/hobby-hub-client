import React from 'react';
import { useLoaderData } from 'react-router';
import Row from '../components/Row/Row';

const AllGroups = () => {
    const groups = useLoaderData()

    return (
        <div>
            all groups are here {groups.length}

            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Group No.</th>
                            <th>Admin Info</th>
                            <th>Group Info</th>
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