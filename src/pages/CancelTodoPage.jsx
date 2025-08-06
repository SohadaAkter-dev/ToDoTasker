import React, { Suspense, lazy } from 'react';
import MainLayout from '../layout/MainLayout'; 
import Loader from '../components/Loader';
const CancelTodo = lazy(()=> import ('../components/CancelTodo')) ;

const CancelTodoPage = () => {
    return (
        <div>
            <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
            <CancelTodo></CancelTodo>
            </Suspense>
        </MainLayout>
        </div>
    );
};

export default CancelTodoPage;