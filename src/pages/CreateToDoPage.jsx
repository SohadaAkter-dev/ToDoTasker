 import React, { Suspense, lazy } from 'react'; 
import MainLayout from '../layout/MainLayout';
import Loader from '../components/Loader';
const CreateTodo = lazy(()=> import ('../components/CreateTodo')) ;
 
 const CreateToDoPage = () => {
    return (
        <div>
            <MainLayout>
            <Suspense fallback={<Loader></Loader>}>
            <CreateTodo></CreateTodo>
            </Suspense>
        </MainLayout>
        </div>
    );
 };
 
 export default CreateToDoPage;