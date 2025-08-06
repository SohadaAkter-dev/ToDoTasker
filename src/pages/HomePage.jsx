import React, { Suspense, lazy } from 'react';
import MainLayout from '../layout/MainLayout';
import Loader from '../components/Loader';
const Home = lazy(()=> import ('../components/Home')) ;

const HomePage = () => {
    return ( 
        <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
            <Home></Home>
            </Suspense>
        </MainLayout> 
    );
};

export default HomePage;