"use client";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

type FormData = {
  email: string;
  password: string;
};

const login = () => {
  const [passwordVisibile, setPasswordVisibile] = useState(false);
  const [serverError, setServerError] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const router = useRouter();

  const handleSubmit = async () => {
    try {
      const payload = {
        name: name,
        password: password,
      };

      const response = await axios.post(
        "https://dev-ibgworkbench.com/getAllProducts",
        {
          name: rememberMe,
          email: serverError,
          password: passwordVisibile,
        },
      );
    } catch (err) {
      setError(err);
      console.log("Error handling from the api's is not working perfectly!");
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Hello World!");
  };

  return (
    <>
      <div className="w-full py-10 min-h-[85vh] bg-[#f1f1f1]">
        <h1 className="text-4xl"></h1>
      </div>
    </>
  );
};

export default login;
