import * as React from "react";
import { useState } from "react";
import { Formik, Form, Field, FormikHelpers } from "formik";
import axios from "axios";
import "./Openchat.scss"; // Correctly import the SCSS file

interface MyFormValues {
  fullName: string;
  email: string;
  yourMessage: string;
}

const validate = (values: MyFormValues) => {
  const errors: Partial<MyFormValues> = {};

  if (!values.fullName) {
    errors.fullName = "Required";
  } else if (values.fullName.length > 30) {
    errors.fullName = "Must be 30 characters or less";
  }

  if (!values.email) {
    errors.email = "Required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
    errors.email = "Invalid email address";
  }

  if (!values.yourMessage) {
    errors.yourMessage = "Required";
  }

  return errors;
};

export const Openchat: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: MyFormValues = {
    fullName: "",
    email: "",
    yourMessage: "",
  };

  const onSubmit = async (
    values: MyFormValues,
    actions: FormikHelpers<MyFormValues>
  ) => {
    setIsSubmitting(true);
    try {
      const response = await axios.post(
        "https://diginnovain.com/api/mail",
        {
          name: values.fullName,
          email: values.email,
          message: values.yourMessage,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const json = response.data;

      if (json.success) {
        setIsSuccess(true);
        setMessage(json.message);
        actions.resetForm();
      } else {
        setIsSuccess(false);
        setMessage(json.message);
      }
    } catch (error) {
      setIsSuccess(false);

      if (axios.isAxiosError(error)) {
        setMessage(
          error.response?.data?.message ||
            "Server Error. Please try again later."
        );
      } else if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("An unexpected error occurred.");
      }

      console.error("Submission Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{backgroundColor:'white', width:'330px', borderRadius: '8px 8px 0 0' , position:'fixed' , top:'100px',right:'20px'}}>
      <div className="header-container">
        <h1>How can we help?</h1>
        <p>We usually respond in a few hours</p>
      </div>
      {isSuccess ? (
        <div className="success-message">
          <h3 className="text-xl text-green-500">Message sent successfully</h3>
          <p>{message}</p>
          <button
            className="mt-6 text-indigo-600 focus:outline-none"
            onClick={() => setIsSuccess(false)}
          >
            Go back
          </button>
        </div>
      ) : (
        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={onSubmit}
        >
          {({ errors, touched }) => (
            <Form noValidate>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <Field
                  id="fullName"
                  name="fullName"
                  placeholder="Full Name"
                  className={
                    errors.fullName && touched.fullName ? "input-error" : ""
                  }
                />
                {errors.fullName && touched.fullName && (
                  <div className="error-text">{errors.fullName}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <Field
                  id="email"
                  name="email"
                  placeholder="Email"
                  type="email"
                  className={errors.email && touched.email ? "input-error" : ""}
                />
                {errors.email && touched.email && (
                  <div className="error-text">{errors.email}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="yourMessage">Your Message</label>
                <Field
                  as="textarea"
                  id="yourMessage"
                  name="yourMessage"
                  placeholder="Your Message"
                  className={
                    errors.yourMessage && touched.yourMessage
                      ? "input-error"
                      : ""
                  }
                />
                {errors.yourMessage && touched.yourMessage && (
                  <div className="error-text">{errors.yourMessage}</div>
                )}
              </div>

              <button type="submit" disabled={isSubmitting} className="openChatbtn">
                {isSubmitting ? "Sending..." : "Submit"}
              </button>
              {message && !isSuccess && (
                <div className="error-message">{message}</div>
              )}
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};
