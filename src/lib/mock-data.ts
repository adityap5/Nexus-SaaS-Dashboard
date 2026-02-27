export const mockRevenueData = [
    { name: "Jan", total: 1200000 },
    { name: "Feb", total: 2100000 },
    { name: "Mar", total: 1800000 },
    { name: "Apr", total: 2400000 },
    { name: "May", total: 2800000 },
    { name: "Jun", total: 3200000 },
    { name: "Jul", total: 4100000 },
    { name: "Aug", total: 3900000 },
    { name: "Sep", total: 4600000 },
    { name: "Oct", total: 5100000 },
    { name: "Nov", total: 5800000 },
    { name: "Dec", total: 6400000 },
];

export const mockUserGrowth = [
    { name: "Week 1", users: 1500 },
    { name: "Week 2", users: 2300 },
    { name: "Week 3", users: 3400 },
    { name: "Week 4", users: 4800 },
];

export const mockSalesData = [
    { name: "Mon", sales: 40000, profit: 24000 },
    { name: "Tue", sales: 30000, profit: 13980 },
    { name: "Wed", sales: 20000, profit: 98000 },
    { name: "Thu", sales: 27800, profit: 39080 },
    { name: "Fri", sales: 18900, profit: 48000 },
    { name: "Sat", sales: 23900, profit: 38000 },
    { name: "Sun", sales: 34900, profit: 43000 },
];

export const mockUsersList = [
    {
        id: "1",
        name: "Rahul Sharma",
        email: "rahul.sharma@example.com",
        status: "Active",
        role: "Admin",
        date: "2024-02-15",
    },
    {
        id: "2",
        name: "Priya Patel",
        email: "priya.patel@example.com",
        status: "Active",
        role: "User",
        date: "2024-02-14",
    },
    {
        id: "3",
        name: "Amit Singh",
        email: "amit.singh@example.com",
        status: "Inactive",
        role: "User",
        date: "2024-02-10",
    },
    {
        id: "4",
        name: "Sneha Reddy",
        email: "sneha.reddy@example.com",
        status: "Active",
        role: "Editor",
        date: "2024-02-08",
    },
    {
        id: "5",
        name: "Vikram Mehta",
        email: "vikram.mehta@example.com",
        status: "Pending",
        role: "User",
        date: "2024-02-05",
    },
    {
        id: "6",
        name: "Neha Gupta",
        email: "neha.gupta@example.com",
        status: "Active",
        role: "Editor",
        date: "2024-02-03",
    },
    {
        id: "7",
        name: "Rohan Desai",
        email: "rohan.desai@example.com",
        status: "Active",
        role: "User",
        date: "2024-02-01",
    }
];

export const formatINR = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(value);
};

export const formatINRLarge = (value: number) => {
    if (value >= 10000000) {
        return `₹${(value / 10000000).toFixed(2)}Cr`;
    }
    if (value >= 100000) {
        return `₹${(value / 100000).toFixed(2)}L`;
    }
    if (value >= 1000) {
        return `₹${(value / 1000).toFixed(1)}k`;
    }
    return `₹${value}`;
};
