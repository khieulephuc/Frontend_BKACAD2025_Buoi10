import React from "react";
import '../FormDangky.css'
import {Formik} from 'formik';

class FormDangky extends React.Component{
     constructor(props){
        super(props);

        this.intialValues = {name: '', amount: '', date: '', category: ''}
    }
    validate = (values) =>{
        var errors = {};
        if(!values.name){
            errors.name = "Bạn cần khai tên !";
        }
        if(!values.amount){
            errors.amount = "Nhập số lượng thích hợp !"
        }
        if(!values.date){
            errors.date = "Yêu cầu nhập ngày sinh !";
        }
        if(!values.category){
            errors.category = "Thể loại!";
        }
        return errors;
    }
    handleSubmit = (values, setSubmitting) =>{
        setTimeout(()=>{
            alert(JSON.stringify(values, null, 4));
            setSubmitting(false);
        }, 400);
    }
    render(){
        return(
            <div id="expenseForm">
                <Formik
                    initialValues={this.intialValues}
                    validate={values => this.validate(values)}
                    onSubmit={(values, {setSubmitting}) => this.handleSubmit(values, setSubmitting)}>
                    {
                        ({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            isSubmitting,
                            // and other goodies
                        }) =>
                            (
                            <form onSubmit={handleSubmit}>
                                <label htmlFor="name">Title<span>{errors.name && touched.name && errors.name}</span></label>
                                <input type="text" id="name" name="name" placeholder="Enter expense title"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    value={values.name}/>
                                <label htmlFor="amount">Amount<span>{errors.amount && touched.amount && errors.amount}Amount</span></label>
                                <input type="number" name="amount" id="amount" placeholder="Enter exprense amount"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    value={values.amount}/>
                                <label htmlFor="date">Date<span>{errors.date && touched.date && errors.date}</span></label>
                                <input type="date" name="date" id="date" placeholder="Enter date"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    value={values.date}/>
                                <label htmlFor="category">Category<span>{errors.category && touched.category && errors.category}</span></label>
                                <select name="category" id="category"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    value={values.category}>
                                        <option value="">Select</option>
                                        <option value="food">Food</option>
                                        <option value="entertainment">Entertainment</option>
                                        <option value="academic">Academic</option>
                                </select>

                                <input type="submit" name="Sublit" disabled={isSubmitting} />
                            </form>
                        )
                    }
                </Formik>
            </div>
        )
    }
}
export default FormDangky;