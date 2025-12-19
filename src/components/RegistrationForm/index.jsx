import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, CheckCircle } from 'lucide-react'; 
import { useFormValidation } from '../../hooks/useFormValidation';
import { toast } from "react-toastify";
import './styles.css';
import { InputField } from './InputField';

const RegistrationForm = () => {
  const { values, errors, handleChange, validate, setIsSubmitting } = useFormValidation({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    if (validate()) {
      // محاكاة إرسال البيانات
      setTimeout(() => {
        toast.success("تم تسجيل الدخول بنجاح");
        setIsSubmitting(false);
      }, 1000);
    } else {
      setIsSubmitting(false);
    }
  };

 

  return (
    <motion.div 
      className="form-card"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header">
        <h2>إنشاء حساب جديد</h2>
        <p>انضم إلينا وابدأ رحلتك الآن</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* حقل الاسم */}
        <InputField 
          i={0}
          type="text"
          name="fullName"
          placeholder="الاسم الكامل"
          value={values.fullName}
          onChange={handleChange}
          error={errors.fullName}
          icon={<User size={18} />}
        />

        {/* حقل البريد */}
        <InputField 
          i={1}
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          icon={<Mail size={18} />}
        />

        {/* حقل كلمة المرور */}
        <InputField 
          i={2}
          type="password"
          name="password"
          placeholder="كلمة المرور"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
          icon={<Lock size={18} />}
        />

        {/* حقل تأكيد كلمة المرور */}
        <InputField 
          i={3}
          type="password"
          name="confirmPassword"
          placeholder="تأكيد كلمة المرور"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          icon={<CheckCircle size={18} />}
        />

        <motion.button
          type="submit"
          className="submit-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          تسجيل الدخول
        </motion.button>
      </form>
    </motion.div>
  );
};



export default RegistrationForm;
