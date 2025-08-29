// components/SearchBar/SearchBar.jsx
import { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const validationSchema = Yup.object().shape({
    searchTerm: Yup.string()
  });

  return (
    <div className="search-bar mb-4">
      <Formik
        initialValues={{ searchTerm: '' }}
        validationSchema={validationSchema}
        onSubmit={(values) => onSearch(values.searchTerm)}
      >
        {({ values, handleChange }) => (
          <Form>
            <div className="input-group">
              <Field
                type="text"
                name="searchTerm"
                className="form-control"
                placeholder="Search for Filipino recipes..."
                value={values.searchTerm}
                onChange={(e) => {
                  handleChange(e);
                  onSearch(e.target.value);
                }}
              />
              <button className="btn btn-outline-secondary" type="submit">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SearchBar;