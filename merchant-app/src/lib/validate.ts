interface Errors {
    street_address?: string;
    email?: string;
    password?: string;
    name?: string;
    username?: string;
    password_confirm?: string;
    role?: string;
    profession?: string;
    city?: string;
    latitude?: string;
    longitude?: string;
    country?: string;
    country_code?:string;
    bio?: string; 
    first_name?:string;
    last_name?:string;
  }
  

export function RegisterUserValidate(values:{
    first_name: string,
    last_name: string,
    country_code: string,
    phone_number: number,
}): Errors {
  const errors:Errors = {};

  // VALIDATE FIRST NAME 
  if(!values.first_name) {
    errors.first_name = 'Required';
  } else if (values.last_name.includes(' ')) {
    errors.first_name = 'No whitespace allowed';
  } else if (values.first_name.length < 2) {
    errors.first_name = 'Name must be greater than 2 characters long';
  }

  // VALIDATE LAST NAME
  if(!values.last_name) {
    errors.last_name = 'Required';
  } else if (values.last_name.includes(' ')) {
    errors.last_name = 'No whitespace allowed';
  } else if (values.last_name.length < 2) {
    errors.last_name = 'Name must be greater than 2 characters long';
  }


  // VALIDATE COUNTRY CODE
  if(!values.country_code) {
    errors.country_code = 'Required';
  } else if (values.country_code.length !== 2) {
    errors.country_code = 'Not IS0 3166 (alpha-2) format.'
  }

  // VALIDATE PHONE NUMBER


  return errors;  
}

export function RegisterValidate(values: {
    name: string;
    profession: string;
    username: string;
    bio: string;
    location: {
      street_address: string;
      city: string;
      country: string;
      coordinates: {
        latitude: number;
        longitude: number;
      };
    };
  }): Errors {
    const errors: Errors = {};
  
    // Validate Name
    if (!values.name) {
      errors.name = 'Required';
    } else if (values.name.includes(' ')) {
      errors.name = 'Invalid name...!';
    } else if(values.name.length < 2) {
      errors.name = 'Name must be greater than 2 characters long';
    }
  
    // Validate Profession
    if (!values.profession) {
      errors.profession = 'Required';
    } else if (values.profession.includes(' ')) {
      errors.profession = 'Invalid profession...!';
    }
  
    // Validate Bio
    if (!values.bio) {
      errors.bio = 'Required';
    }
  
    // // Validate Street Address
    // if (!values.location.street_address) {
    //   errors.street_address = 'Required';
    // }
  
    // Validate City
    if (!values.location.city) {
      errors.city = 'Required';
    }
  
    // Validate Country
    if (!values.location.country) {
      errors.country = 'Required';
    }
  
    // Optionally, add validation for coordinates if necessary
    // Ensure latitude and longitude are within valid ranges
    if (
      values.location.coordinates.latitude < -90 ||
      values.location.coordinates.latitude > 90
    ) {
      errors.latitude = 'Invalid latitude value';
    }
    if (
      values.location.coordinates.longitude < -180 ||
      values.location.coordinates.longitude > 180
    ) {
      errors.longitude = 'Invalid longitude value';
    }
  
    return errors;
  }
  
  export function BasicInfoValidate(values: {
    name: string;
    profession: string;
    username: string;
    bio: string;
  }): Errors {
    const errors: Errors = {};
  
    if (!values.name) {
      errors.name = 'Required';
    } else if (values.name.includes(' ')) {
      errors.name = 'Invalid name...!';
    }
    else if(values.name.length < 2) {
      errors.name = 'Name must be greater than 2 characters long';
    }
  
    if (!values.profession) {
      errors.profession = 'Required';
    } else if (values.profession.includes(' ')) {
      errors.profession = 'Invalid profession...!';
    }
    
    // if(!values.username) {
    //   errors.username = 'Required';
    // } else if (values.username.includes(' ')) {
    //   errors.username = 'Invalid username!, White spaces are not allowed';
    // } else if (values.username.includes('@')) {
    //   errors.username = 'Invalid username!, \'@\' is not allowed';
    // }
    // if (!values.street) {
    //   errors.street = 'Required';
    // } else if (values.street.includes(' ')) {
    //   errors.street = 'Invalid street...!';
    // }
  
    // if (!values.city) {
    //   errors.city = 'Required';
    // } else if (values.city.includes(' ')) {
    //   errors.city = 'Invalid city...!';
    // }
  
    // if (!values.country) {
    //   errors.country = 'Required';
    // } else if (values.country.includes(' ')) {
    //   errors.country = 'Invalid country...!';
    // }
  
    if (!values.bio) {
      errors.bio = 'Required';
    } 
    // else if (values.description.includes(' ')) {
    //   errors.description = 'Invalid description...!';
    // }
  
    return errors;
  }

  export function LocationInfoValidate(values: {
    street_address: string;
    city: string;
  }): Errors {
    const errors: Errors = {};
    
    if (!values.city) {
        errors.city = 'Required';
      }
    
  
      return errors;
  }