
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEPARTMENTS } from '../assets/assets'
import { Loader2Icon } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../api/axios'

const EmployeeForm = ({ initialData, OnSuccess, OnCancel }) => {

    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})

    const isEditMode = !!initialData

    // ================= VALIDATION =================

    const validateForm = (data) => {

        const newErrors = {}

        // Name: Unicode letters, spaces, apostrophes and hyphens
        const nameRegex = /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u

        // First Name
        if (!data.firstName?.trim()) {
            newErrors.firstName = "First name is required"
        } else if (data.firstName.trim().length > 50) {
            newErrors.firstName = "First name cannot exceed 50 characters"
        } else if (!nameRegex.test(data.firstName.trim())) {
            newErrors.firstName = "Name can contain only letters, spaces, hyphens and apostrophes"
        }

        // Last Name
        if (!data.lastName?.trim()) {
            newErrors.lastName = "Last name is required"
        } else if (data.lastName.trim().length > 50) {
            newErrors.lastName = "Last name cannot exceed 50 characters"
        } else if (!nameRegex.test(data.lastName.trim())) {
            newErrors.lastName = "Last name can contain only letters, spaces, hyphens and apostrophes"
        }

        // Join Date
        if (!data.joinDate) {
            newErrors.joinDate = "Joining date is required"
        } else if (Number.isNaN(new Date(data.joinDate).getTime())) {
            newErrors.joinDate = "Invalid joining date"
        }

        // Phone
        const phoneRegex = /^[6-9]\d{9}$/

        if (!data.phone?.trim()) {
            newErrors.phone = "Phone number is required"
        } else if (!phoneRegex.test(data.phone.trim())) {
            newErrors.phone = "Enter a valid 10-digit mobile number"
        }

        // Department
        if (!data.department) {
            newErrors.department = "Please select a department"
        } else if (!DEPARTMENTS.includes(data.department)) {
            newErrors.department = "Invalid department selected"
        }

        // Position
        if (!data.position?.trim()) {
            newErrors.position = "Position is required"
        } else if (data.position.trim().length > 100) {
            newErrors.position = "Position cannot exceed 100 characters"
        }

        // Salary Validation
        const salaryFields = [
            "basicSalary",
            "allowances",
            "deductions"
        ]

        salaryFields.forEach((field) => {

            const value = data[field]

            if (
                value === "" ||
                value === undefined ||
                !Number.isFinite(Number(value))
            ) {
                newErrors[field] = "Please enter a valid amount"
            } else if (Number(value) < 0) {
                newErrors[field] = "Amount cannot be negative"
            }
        })

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!data.email?.trim()) {
            newErrors.email = "Email is required"
        } else if (!emailRegex.test(data.email.trim())) {
            newErrors.email = "Enter a valid email address"
        }

        // Password
        if (!isEditMode && !data.password) {
            newErrors.password = "Password is required"
        } else if (data.password && data.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters"
        }

        // Role
        if (!["ADMIN", "EMPLOYEE"].includes(data.role)) {
            newErrors.role = "Invalid role selected"
        }

        // Employment Status
        if (
            isEditMode &&
            !["ACTIVE", "INACTIVE"].includes(data.employmentStatus)
        ) {
            newErrors.employmentStatus = "Invalid employment status"
        }

        return newErrors
    }

    // ================= CLEAR FIELD ERROR =================

    const handleFieldChange = (e) => {

        const { name } = e.target

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }))
    }

    // ================= ERROR COMPONENT =================

    const FieldError = ({ name }) => {

        return errors[name] ? (
            <p className="text-red-500 text-xs mt-1">
                {errors[name]}
            </p>
        ) : null
    }

    // ================= FORM SUBMIT =================

    const handleSubmit = async (e) => {

        e.preventDefault()

        const formElement = e.target
        const formData = new FormData(formElement)

        const employeeData = Object.fromEntries(
            formData.entries()
        )

        // Trim text fields
        employeeData.firstName = employeeData.firstName?.trim()
        employeeData.lastName = employeeData.lastName?.trim()
        employeeData.phone = employeeData.phone?.trim()
        employeeData.email = employeeData.email?.trim().toLowerCase()
        employeeData.position = employeeData.position?.trim()
        employeeData.department = employeeData.department?.trim()

        // Remove empty password during edit
        if (isEditMode && !employeeData.password) {
            delete employeeData.password
        }

        // Frontend validation
        const validationErrors = validateForm(employeeData)

        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            toast.error("Please fix the errors in the form")
            return
        }

        setLoading(true)

        try {

            let response

            if (isEditMode) {

                const employeeId = initialData.id || initialData._id

                response = await api.put(
                    `/employees/${employeeId}`,
                    employeeData
                )

                toast.success("Employee updated successfully")

            } else {

                response = await api.post(
                    '/employees',
                    employeeData
                )

                toast.success("Employee created successfully")
            }

            if (OnSuccess) {
                OnSuccess(response.data)
            }

        } catch (error) {

            console.error("Form submit error:", error)

            const serverError =
                error?.response?.data?.error ||
                error?.response?.data?.message

            if (serverError?.toLowerCase().includes("email already exists")) {

                setErrors((prev) => ({
                    ...prev,
                    email: "This email is already registered"
                }))

            } else {

                toast.error(serverError || "Something went wrong")
            }

        } finally {

            setLoading(false)
        }
    }

    // ================= UI =================

    return (

        <form
            onSubmit={handleSubmit}
            noValidate
            className='space-y-6 max-w-3xl animate-fade-in'
        >

            {/* Personal Information */}

            <div className='card p-5 sm:p-6'>

                <h3 className='font-medium mb-2 pb-4 border-b border-slate-100'>
                    Personal Information
                </h3>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700'>

                    {/* First Name */}

                    <div>
                        <label className='block mb-2'>First Name</label>

                        <input
                            type="text"
                            name="firstName"
                            defaultValue={initialData?.firstName}
                            maxLength={50}
                            autoComplete="given-name"
                            onChange={handleFieldChange}
                            aria-invalid={!!errors.firstName}
                            required
                        />

                        <FieldError name="firstName" />
                    </div>

                    {/* Last Name */}

                    <div>
                        <label className='block mb-2'>Last Name</label>

                        <input
                            type="text"
                            name="lastName"
                            defaultValue={initialData?.lastName}
                            maxLength={50}
                            autoComplete="family-name"
                            onChange={handleFieldChange}
                            aria-invalid={!!errors.lastName}
                            required
                        />

                        <FieldError name="lastName" />
                    </div>

                    {/* Join Date */}

                    <div>
                        <label className='block mb-2'>Join Date</label>

                        <input
                            type="date"
                            name="joinDate"
                            defaultValue={
                                initialData?.joinDate
                                    ? new Date(initialData.joinDate).toISOString().split("T")[0]
                                    : ""
                            }
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="joinDate" />
                    </div>

                    {/* Phone */}

                    <div>
                        <label className='block mb-2'>Phone</label>

                        <input
                            type="tel"
                            name="phone"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="Enter 10-digit mobile number"
                            defaultValue={initialData?.phone}
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="phone" />
                    </div>

                    {/* Bio */}

                    <div className='sm:col-span-2'>

                        <label className='block mb-2'>Bio (optional)</label>

                        <textarea
                            name="bio"
                            defaultValue={initialData?.bio}
                            rows={3}
                            maxLength={500}
                            className='resize-none'
                            placeholder='Brief Description'
                        />

                    </div>

                </div>
            </div>

            {/* Employment Details */}

            <div className='card p-5 sm:p-6'>

                <h3 className='font-medium mb-2 pb-4 border-b border-slate-100'>
                    Employment Details
                </h3>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>

                    {/* Department */}

                    <div>
                        <label className='block mb-2'>Department</label>

                        <select
                            name="department"
                            defaultValue={initialData?.department || ""}
                            onChange={handleFieldChange}
                            required
                        >
                            <option value="">Select Department</option>

                            {DEPARTMENTS.map((department) => (
                                <option key={department} value={department}>
                                    {department}
                                </option>
                            ))}

                        </select>

                        <FieldError name="department" />
                    </div>

                    {/* Position */}

                    <div>
                        <label className='block mb-2'>Position</label>

                        <input
                            type="text"
                            name="position"
                            maxLength={100}
                            defaultValue={initialData?.position}
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="position" />
                    </div>

                    {/* Basic Salary */}

                    <div>
                        <label className='block mb-2'>Basic Salary</label>

                        <input
                            type="number"
                            name="basicSalary"
                            min="0"
                            step="0.01"
                            defaultValue={initialData?.basicSalary ?? 0}
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="basicSalary" />
                    </div>

                    {/* Allowances */}

                    <div>
                        <label className='block mb-2'>Allowances</label>

                        <input
                            type="number"
                            name="allowances"
                            min="0"
                            step="0.01"
                            defaultValue={initialData?.allowances ?? 0}
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="allowances" />
                    </div>

                    {/* Deductions */}

                    <div>
                        <label className='block mb-2'>Deductions</label>

                        <input
                            type="number"
                            name="deductions"
                            min="0"
                            step="0.01"
                            defaultValue={initialData?.deductions ?? 0}
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="deductions" />
                    </div>

                    {/* Employment Status */}

                    {isEditMode && (

                        <div>
                            <label className='block mb-2'>Status</label>

                            <select
                                name="employmentStatus"
                                defaultValue={initialData?.employmentStatus || "ACTIVE"}
                                onChange={handleFieldChange}
                            >
                                <option value="ACTIVE">Active</option>
                                <option value="INACTIVE">Inactive</option>
                            </select>

                            <FieldError name="employmentStatus" />
                        </div>

                    )}

                </div>
            </div>

            {/* Account Setup */}

            <div className='card p-5 sm:p-6'>

                <h3 className='text-base font-medium text-slate-900 mb-2 pb-4 border-b border-slate-100'>
                    Account Setup
                </h3>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>

                    {/* Work Email */}

                    <div className='sm:col-span-2'>

                        <label className='block mb-2'>Work Email</label>

                        <input
                            type="email"
                            name="email"
                            defaultValue={initialData?.email}
                            autoComplete="email"
                            onChange={handleFieldChange}
                            required
                        />

                        <FieldError name="email" />
                    </div>

                    {/* Create Password */}

                    {!isEditMode && (

                        <div>
                            <label className='block mb-2'>Temporary Password</label>

                            <input
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                minLength={8}
                                onChange={handleFieldChange}
                                required
                            />

                            <FieldError name="password" />
                        </div>

                    )}

                    {/* Change Password */}

                    {isEditMode && (

                        <div>
                            <label className='block mb-2'>Change Password</label>

                            <input
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                minLength={8}
                                placeholder='Leave blank to keep current'
                                onChange={handleFieldChange}
                            />

                            <FieldError name="password" />
                        </div>

                    )}

                    {/* System Role */}

                    <div>

                        <label className='block mb-2'>System Role</label>

                        <select
                            name="role"
                            defaultValue={initialData?.user?.role || "EMPLOYEE"}
                            onChange={handleFieldChange}
                            required
                        >
                            <option value="EMPLOYEE">Employee</option>
                            <option value="ADMIN">Admin</option>
                        </select>

                        <FieldError name="role" />

                    </div>

                </div>
            </div>

            {/* Buttons */}

            <div className='flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2'>

                <button
                    onClick={() => OnCancel ? OnCancel() : navigate(-1)}
                    type='button'
                    className='btn-secondary'
                    disabled={loading}
                >
                    Cancel
                </button>

                <button
                    type='submit'
                    className='btn-primary'
                    disabled={loading}
                >

                    {loading && (
                        <Loader2Icon className='w-4 h-4 mr-2 animate-spin' />
                    )}

                    {isEditMode ? "Update Employee" : "Create Employee"}

                </button>

            </div>

        </form>
    )
}

export default EmployeeForm
