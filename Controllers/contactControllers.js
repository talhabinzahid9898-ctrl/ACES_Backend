const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: process.env.MAIL_SECURE === "true",

    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD
    }
});


const sendContactEmail = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            subject,
            message
        } = req.body;


        // Required fields
        if (!name || !email || !subject || !message) {

            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields."
            });

        }


        const mailOptions = {

            from: process.env.MAIL_FROM,

            to: process.env.MAIL_USER,

            replyTo: email,

            subject: `ACES Website Query: ${subject}`,

            html: `
                <div style="font-family: Arial, sans-serif; max-width: 700px; margin: auto;">

                    <h2 style="color: #bf1e2d;">
                        New Contact Query
                    </h2>

                    <hr>

                    <p>
                        <strong>Name:</strong>
                        ${name}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        ${email}
                    </p>

                    <p>
                        <strong>Phone:</strong>
                        ${phone || "Not provided"}
                    </p>

                    <p>
                        <strong>Subject:</strong>
                        ${subject}
                    </p>

                    <h3>Message</h3>

                    <div style="
                        background: #f5f5f5;
                        padding: 20px;
                        border-left: 4px solid #bf1e2d;
                    ">
                        ${message}
                    </div>

                </div>
            `
        };


        await transporter.sendMail(mailOptions);


        return res.status(200).json({

            success: true,

            message: "Your query has been sent successfully."

        });


    } catch (error) {

        console.error("Contact email error:", error);

        return res.status(500).json({

            success: false,

            message: "Unable to send your query. Please try again later."

        });

    }

};


module.exports = {
    sendContactEmail
};

