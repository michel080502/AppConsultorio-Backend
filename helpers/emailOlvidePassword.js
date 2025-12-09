import nodemailer from "nodemailer";

const olvidePassword = (datos) => {
  // Looking to send emails in production? Check out our Email API/SMTP product!
  var transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const {email, nombre, token} = datos;

  //Enviar el email de prueba
  const info = transport.sendMail({
    from: "APV - Administrador de Pacientes de Veterinaria",
    to: email,
    subject: "Restablece tu Contraseña",
    text: "Restablece tu Contraseña",
    html: `
    <div style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f4f4f4;">
        <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f4f4f4;">
            <tr>
                <td style="padding: 40px 0;">
                    <table role="presentation" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #3b82f6; padding: 40px 30px; text-align: center; border-radius: 8px 8px 0 0;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; margin-bottom: 10px;">
                                    <circle cx="11" cy="4" r="2"/>
                                    <circle cx="18" cy="8" r="2"/>
                                    <circle cx="20" cy="16" r="2"/>
                                    <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>
                                </svg>
                                <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">APV</h1>
                            </td>
                        </tr>
                        
                        <!-- Content -->
                        <tr>
                            <td style="padding: 40px 30px;">
                                <h2 style="margin: 0 0 20px 0; color: #333333; font-size: 24px; font-weight: bold;">Restablece tu Contraseña</h2>
                                
                                <p style="margin: 0 0 20px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                                    Hola <strong style="color: #333333;">${nombre}</strong>, has solicitado restablecer tu contraseña.
                                </p>
                                
                                <p style="margin: 0 0 30px 0; color: #666666; font-size: 16px; line-height: 1.6;">
                                    Para crear una nueva contraseña, haz clic en el siguiente botón:
                                </p>
                                
                                <!-- Button -->
                                <table role="presentation" style="margin: 0 auto;">
                                    <tr>
                                        <td style="text-align: center;">
                                            <a href="${process.env.FRONTEND_URL}/olvide-password/${token}" 
                                            style="display: inline-block; padding: 16px 40px; background-color: #3b82f6; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 4px 6px rgba(59, 130, 246, 0.3);">
                                                Restablecer Contraseña
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                                
                                <p style="margin: 30px 0 0 0; color: #999999; font-size: 14px; line-height: 1.6;">
                                    Si el botón no funciona, copia y pega este enlace en tu navegador:
                                </p>
                                <p style="margin: 10px 0 0 0; word-break: break-all;">
                                    <a href="${process.env.FRONTEND_URL}/olvide-password/${token}" 
                                    style="color: #3b82f6; text-decoration: none; font-size: 14px;">
                                        ${process.env.FRONTEND_URL}/olvide-password/${token}
                                    </a>
                                </p>
                                
                                <!-- Security Notice -->
                                <div style="margin-top: 30px; padding: 15px; background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px;">
                                    <p style="margin: 0; color: #92400e; font-size: 14px; line-height: 1.6;">
                                        <strong>⚠️ Aviso de Seguridad:</strong> No compartas este enlace con nadie por tu seguridad.
                                    </p>
                                </div>
                            </td>
                        </tr>
                        
                        <!-- Footer -->
                        <tr>
                            <td style="padding: 30px; background-color: #f9f9f9; border-radius: 0 0 8px 8px; border-top: 1px solid #eeeeee;">
                                <p style="margin: 0; color: #999999; font-size: 14px; line-height: 1.6; text-align: center;">
                                    Si tú no solicitaste restablecer tu contraseña, puedes ignorar este mensaje de forma segura. Tu contraseña no será modificada.
                                </p>
                                <p style="margin: 15px 0 0 0; color: #cccccc; font-size: 12px; text-align: center;">
                                    © 2025 APV. Todos los derechos reservados.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </div>
    `, 

  })
};

export default olvidePassword;