import React, { Suspense, lazy } from 'react';
import ProgressTodo from '../components/ProgressTodo';
import MainLayout from '../layout/MainLayout';
const Loader = lazy(()=> import ('../components/Loader')) ;

const ProgressTodoPage = () => {
    return (
        <div>
            <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
            <ProgressTodo></ProgressTodo>
            </Suspense>
        </MainLayout>
        </div>
    );
};

export default ProgressTodoPage;