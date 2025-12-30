import cookies from 'js-cookie';

export let helperFunction = () => {
    // Example helper function
    const token = cookies.get('token');
    return token;
};

