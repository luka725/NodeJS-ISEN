const currentYear = new Date().getFullYear();

module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Book', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: { msg: "This title is already taken. Please choose a unique title." },
            validate: {
                notEmpty: { msg: "Title cannot be empty." },
                len: {
                    args: [1, 100],
                    msg: "Title must be between 1 and 100 characters."
                },
                // Updated to use the built-in 'is' validator for consistency and conciseness
                is: {
                    // Regex for letters, numbers, and spaces
                    args: /^[a-zA-Z0-9\s]+$/,
                    msg: "Title must only contain letters, numbers, and spaces."
                }
            }
        },
        author: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Author cannot be empty." },
                len: {
                    args: [1, 50],
                    msg: "Author name must be between 2 and 100 characters."
                }
            }
        },
        isbn: {
            type: DataTypes.STRING,
            unique: { msg: "This ISBN is already registered for another book." },
            allowNull: false,
            validate: {
                notEmpty: { msg: "ISBN cannot be empty." },
                // Updated validation for exactly 13 digits
                is: {
                    args: /^\d{13}$/,
                    msg: "ISBN must be exactly 13 digits long and contain only numbers."
                }
            }
        },
        publicationYear: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Publication year cannot be empty." },
                isInt: { msg: "Publication year must be an integer." },
                min: {
                    args: [1400], // Assuming no valid book was published before 1400
                    msg: "Publication year must be 1400 or later."
                },
                max: {
                    args: [currentYear], // Cannot be published in the future
                    msg: `Publication year cannot be later than the current year (${currentYear}).`
                }
            }
        },
        genre: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Genre cannot be empty." },
                // Enforce that the genre must be one of the allowed values
                // isIn: {
                //     args: [
                //         ['Fantasy', 'Sci-Fi', 'Romance', 'Thriller', 'History', 'Biography', 'Horror', 'Poetry']
                //     ],
                //     msg: "Invalid genre. The genre must be one of the allowed categories: Fantasy, Sci-Fi, Romance, Thriller, History, Biography, Horror, or Poetry."
                // }
            }
        },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        timestamps: true,
        createdAt: 'createdAt',
        updatedAt: false
    });
};