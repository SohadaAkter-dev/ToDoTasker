import React, { Suspense, lazy } from 'react'; 
import Loader from '../components/Loader';
import MainLayout from '../layout/MainLayout';
const CompletedTodo = lazy(()=> import ('../components/CompletedTodo')) ;

const CompletedTodoPage = () => {
    return (
        <div>
            <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
            <CompletedTodo></CompletedTodo>
            </Suspense>
        </MainLayout>
        </div>
    );
};

export default CompletedTodoPage;