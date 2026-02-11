"use client"

import i18next from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
  en: {
    translation: {
      common: {
        search: "Search...",
        settings: "Settings",
        logout: "Log out",
        profile: "Profile",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        add: "Add",
        reset: "Reset",
        workspaces: "Workspaces",
        teams: "Teams",
        product: "Product",
        kanban: "Kanban"
      },
      dashboard: {
        title: "Dashboard",
        overview: "Overview",
        stats: {
          totalUsers: "Total Users",
          totalRevenue: "Total Revenue",
          activeSessions: "Active Sessions",
          conversionRate: "Conversion Rate"
        },
        recentActivity: "Recent Activity"
      },
      users: {
        title: "Users",
        manageUsers: "Manage your users and their account permissions.",
        addUser: "Add User",
        searchUsers: "Search users...",
        name: "Name",
        email: "Email",
        role: "Role",
        status: "Status",
        actions: "Actions",
        createdAt: "Created At",
        noUsers: "No users found",
        noUsersDescription: "Try adjusting your search or add a new user",
        roles: {
          admin: "Admin",
          user: "User",
          editor: "Editor"
        },
        statuses: {
          active: "Active",
          inactive: "Inactive",
          pending: "Pending"
        }
      },
      data: {
        title: "Data Tables",
        description: "View and manage your data with powerful table features.",
        invoiceId: "Invoice ID",
        customer: "Customer",
        amount: "Amount",
        date: "Date",
        noResults: "No results found",
        noResultsDescription: "Try adjusting your search or filters",
        invoiceStatuses: {
          paid: "Paid",
          pending: "Pending",
          overdue: "Overdue"
        }
      },
      settings: {
        title: "Settings",
        manageSettings: "Manage your account settings and preferences.",
        themeSettings: "Theme Settings",
        adjustAppearance: "Adjust appearance and layout to suit your preferences.",
        sections: {
          theme: "Theme",
          sidebar: "Sidebar Style",
          layout: "Layout Mode",
          direction: "Direction",
          mainColor: "Main Color",
          radius: "Radius",
          fontSize: "Font Size",
          fontType: "Font Type"
        },
        theme: {
          system: "System",
          light: "Light",
          dark: "Dark",
          description: "Choose between system preference, light mode, or dark mode"
        },
        sidebar: {
          inset: "Inset",
          floating: "Floating",
          sidebar: "Sidebar",
          description: "Choose between inset, floating, or standard sidebar layout"
        },
        layout: {
          default: "Default",
          compact: "Compact",
          fullLayout: "Full Layout",
          description: "Choose between default expanded, compact icon-only, or full layout mode"
        },
        direction: {
          ltr: "Left to Right",
          rtl: "Right to Left",
          description: "Choose between left-to-right or right-to-left site direction"
        },
        profile: "Profile",
        account: "Account",
        notifications: "Notifications",
        appearance: "Appearance",
        changePassword: "Update Password",
        saveChanges: "Save Changes",
        savePreferences: "Save Preferences",
        newPassword: "New Password",
        confirmPassword: "Confirm Password",
        readingMode: "Reading Mode",
        stopReadingMode: "Stop Reading Mode"
      },
      platform: "Platform"
    }
  },
  ar: {
    translation: {
      common: {
        search: "بحث...",
        settings: "الإعدادات",
        logout: "تسجيل الخروج",
        profile: "الملف الشخصي",
        save: "حفظ",
        cancel: "إلغاء",
        delete: "حذف",
        edit: "تعديل",
        add: "إضافة",
        reset: "إعادة تعيين",
        workspaces: "مساحات العمل",
        teams: "الفرق",
        product: "المنتجات",
        kanban: "كانبان"
      },
      dashboard: {
        title: "لوحة التحكم",
        overview: "نظرة عامة",
        stats: {
          totalUsers: "إجمالي المستخدمين",
          totalRevenue: "إجمالي الإيرادات",
          activeSessions: "الجلسات النشطة",
          conversionRate: "معدل التحويل"
        },
        recentActivity: "النشاط الأخير"
      },
      users: {
        title: "المستخدمين",
        manageUsers: "إدارة المستخدمين وصلاحيات حساباتهم.",
        addUser: "إضافة مستخدم",
        searchUsers: "البحث في المستخدمين...",
        name: "الاسم",
        email: "البريد الإلكتروني",
        role: "الدور",
        status: "الحالة",
        actions: "الإجراءات",
        createdAt: "تاريخ الإنشاء",
        noUsers: "لم يتم العثور على مستخدمين",
        noUsersDescription: "حاول تعديل البحث أو إضافة مستخدم جديد",
        roles: {
          admin: "مدير",
          user: "مستخدم",
          editor: "محرر"
        },
        statuses: {
          active: "نشط",
          inactive: "غير نشط",
          pending: "قيد الانتظار"
        }
      },
      data: {
        title: "جداول البيانات",
        description: "عرض وإدارة البيانات مع ميزات الجدول القوية.",
        invoiceId: "معرف الفاتورة",
        customer: "العميل",
        amount: "المبلغ",
        date: "التاريخ",
        noResults: "لم يتم العثور على نتائج",
        noResultsDescription: "حاول تعديل البحث أو الفلاتر",
        invoiceStatuses: {
          paid: "مدفوع",
          pending: "قيد الانتظار",
          overdue: "متأخر"
        }
      },
      settings: {
        title: "الإعدادات",
        manageSettings: "إدارة إعدادات الحساب وتفضيلاتك.",
        themeSettings: "إعدادات السمة",
        adjustAppearance: "ضبط المظهر والتخطيط لتناسب تفضيلاتك.",
        sections: {
          theme: "السمة",
          sidebar: "نمط الشريط الجانبي",
          layout: "نمط التخطيط",
          direction: "الاتجاه",
          mainColor: "اللون الرئيسي",
          radius: "نصف القطر",
          fontSize: "حجم الخط",
          fontType: "نوع الخط"
        },
        theme: {
          system: "النظام",
          light: "فاتح",
          dark: "داكن",
          description: "اختيار بين تفضيل النظام، الوضع الفاتح، أو الوضع الداكن"
        },
        sidebar: {
          inset: "مضمون",
          floating: "عائم",
          sidebar: "شريط جانبي",
          description: "اختيار بين تخطيط مضمون، عائم، أو شريط جانبي قياسي"
        },
        layout: {
          default: "افتراضي",
          compact: "مضغوط",
          fullLayout: "تخطيط كامل",
          description: "اختيار بين التخطيط الموسع الافتراضي، أوضطط أيقونات فقط، أو وضع التخطيط الكامل"
        },
        direction: {
          ltr: "من اليسار إلى اليمين",
          rtl: "من اليمين إلى اليسار",
          description: "اختيار بين اتجاه الموقع من اليسار إلى اليمين أو من اليمين إلى اليسار"
        },
        profile: "الملف الشخصي",
        account: "الحساب",
        notifications: "الإشعارات",
        appearance: "المظهر",
        changePassword: "تحديث كلمة المرور",
        saveChanges: "حفظ التغييرات",
        savePreferences: "حفظ التفضيلات",
        newEmail: "البريد الإلكتروني الجديد",
        currentPassword: "كلمة المرور الحالية",
        newPassword: "كلمة المرور الجديدة",
        confirmPassword: "تأكيد كلمة المرور",
        readingMode: "وضع القراءة",
        stopReadingMode: "إيقاف وضع القراءة"
      },
      platform: "المنصة"
    }
  }
}

i18next
  .use(initReactI18next)
  .init({
    resources,
    lng: "ar",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  })

export default i18next
