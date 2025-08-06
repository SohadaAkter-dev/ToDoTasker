import React, { Suspense, lazy } from 'react';
import MainLayout from '../layout/MainLayout';
import Loader from '../components/Loader';
const Profile = lazy(()=> import ('../components/Profile')) ;

const ProfilePage = () => {
    return (
        <div>
            <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
             <Profile></Profile>
            </Suspense>
        </MainLayout>
        </div>
    );
};

export default ProfilePage;