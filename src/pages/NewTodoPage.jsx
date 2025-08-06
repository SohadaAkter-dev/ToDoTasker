import React, { Suspense, lazy } from 'react'; 
import MainLayout from '../layout/MainLayout';
import Loader from '../components/Loader';
const NewTodo = lazy(()=> import ('../components/NewTodo')) ;

const NewTodoPage = () => {
    return (
        <div>
            <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
            <NewTodo></NewTodo>
            </Suspense>
        </MainLayout>
        </div>
    );
};

export default NewTodoPage;