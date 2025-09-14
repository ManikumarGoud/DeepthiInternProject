import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../store/authSlice';
import { TextField, Button, Box } from '@mui/material';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { toast } from 'react-toastify';

export default function Register() {
  const dispatch = useDispatch();
  const { register: formRegister, handleSubmit, watch, formState: { errors } } = useForm();
  const authStatus = useSelector(state => state.auth.status);

  const onSubmit = async data => {
    try {
      const formattedData = {
        ...data,
        mobile_no: `+${data.mobile_no}`, // PhoneInput returns phone without +
        signup_type: 'e', // as per requirement
      };
      const result = await dispatch(register(formattedData)).unwrap();
      toast.success(result.message || 'Registration successful. Verify your mobile OTP.');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextField label="Full Name" fullWidth {...formRegister('full_name', { required: 'Full name required' })} error={!!errors.full_name} helperText={errors.full_name?.message} margin="normal" />
      
      <TextField label="Email" type="email" fullWidth {...formRegister('email', {
        required: 'Email required',
        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
      })} error={!!errors.email} helperText={errors.email?.message} margin="normal" />
      
      <TextField label="Password" type="password" fullWidth {...formRegister('password', { required: 'Password required', minLength: { value: 8, message: 'Minimum 8 chars' } })} error={!!errors.password} helperText={errors.password?.message} margin="normal" />
      
      <PhoneInput country={'in'} {...formRegister('mobile_no', { required: 'Mobile number required' })} inputProps={{ name: 'mobile_no' }} />
      {errors.mobile_no && <p style={{color: 'red'}}>{errors.mobile_no.message}</p>}
      
      <TextField select label="Gender" fullWidth {...formRegister('gender', { required: 'Gender required' })} error={!!errors.gender} helperText={errors.gender?.message} margin="normal" SelectProps={{ native: true }}>
        <option value=""></option>
        <option value="m">Male</option>
        <option value="f">Female</option>
        <option value="o">Other</option>
      </TextField>      
      
      <Button variant="contained" type="submit" disabled={authStatus === 'loading'}>Register</Button>
    </Box>
  );
}
