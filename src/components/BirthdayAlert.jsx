import React, { useMemo } from 'react';
import { Gift, Phone, Calendar } from 'lucide-react';

const BirthdayAlert = ({ students }) => {
    const birthdaysToday = useMemo(() => {
        if (!students || students.length === 0) return [];

        const today = new Date();
        const currentMonth = today.getMonth();
        const currentDay = today.getDate();

        return students.filter(student => {
            if (!student.dob) return false;

            let date;

            // Excel serial number handling
            if (typeof student.dob === 'number') {
                date = new Date(Math.round((student.dob - 25569) * 86400 * 1000));
            } else {
                date = new Date(student.dob);
            }

            if (isNaN(date.getTime())) return false;

            return (
                date.getMonth() === currentMonth &&
                date.getDate() === currentDay
            );
        });
    }, [students]);

    if (birthdaysToday.length === 0) {
        return (
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-gray-500 font-medium">No birthdays today</h3>
                <p className="text-sm text-gray-400">Check back tomorrow!</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl shadow-sm border border-pink-100">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white rounded-full shadow-sm">
                    <Gift className="w-6 h-6 text-pink-500" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-800">
                        Birthdays Today!
                    </h2>
                    <p className="text-sm text-pink-600 font-medium">
                        {birthdaysToday.length} student(s) celebrating
                    </p>
                </div>
            </div>

            <div className="grid gap-4">
                {birthdaysToday.map((student, index) => (
                    <div
                        key={index}
                        className="bg-white p-4 rounded-lg shadow-sm border border-pink-100 flex justify-between items-center"
                    >
                        <div>
                            <h3 className="font-bold text-gray-800 text-lg">
                                {student.name}
                            </h3>

                            {/* ✅ FIX: mobile */}
                            <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                                <Phone className="w-4 h-4" />
                                <span>{student.mobile || 'No phone number'}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                const phone = student.mobile
                                    ?.toString()
                                    .replace(/\D/g, '');
                                if (phone) {
                                    window.open(`https://wa.me/${phone}`, '_blank');
                                }
                            }}
                            className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center gap-2"
                        >
                            <Phone className="w-4 h-4" />
                            WhatsApp
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BirthdayAlert;
