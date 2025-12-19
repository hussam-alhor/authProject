import { useState } from 'react';

export const useFormValidation = (initialState) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
    // تنظيف الخطأ بمجرد الكتابة لتحسين تجربة المستخدم
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };
  
  const validate = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // الاسم
    if (!values.fullName.trim()) tempErrors.fullName = "الاسم الكامل مطلوب";

    // البريد الإلكتروني
    if (!values.email) {
      tempErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!emailRegex.test(values.email)) {
      tempErrors.email = "صيغة البريد الإلكتروني غير صحيحة";
    }

    // كلمة المرور
    if (!values.password) {
      tempErrors.password = "كلمة المرور مطلوبة";
    } else if (values.password.length < 6) {
      tempErrors.password = "يجب أن تكون 6 أحرف على الأقل";
    }

    // تأكيد كلمة المرور
    if (!values.confirmPassword) {
      tempErrors.confirmPassword = "تأكيد كلمة المرور مطلوب";
    } else if (values.confirmPassword !== values.password) {
      tempErrors.confirmPassword = "كلمات المرور غير متطابقة";
    }

    setErrors(tempErrors);
    // إرجاع true إذا لم تكن هناك أخطاء
    return Object.keys(tempErrors).length === 0;
  };

  return { values, errors, isSubmitting, handleChange, validate, setIsSubmitting };
};
