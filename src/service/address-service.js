import { prisma } from "../lib/prisma.js";
import { getContactValidation } from "../validation/contact-validation";
import { ResponseError } from "../error/response-error";
import { createAddressValidation } from "../validation/address-validation";
import { validate } from "../validation/validation.js";

const create = async (user, contactId, request) => {
  contactId = validate(getContactValidation, contactId);

  const totalContactInDatabase = await prisma.contact.count({
    where: {
      username: user.username,
      id: contactId,
    },
  });

  if (totalContactInDatabase !== 1) {
    throw new ResponseError(404, "contact is not found");
  }

  const address = validate(createAddressValidation, request);
  address.contact_id = contactId;

  return prisma.address.create({
    data: address,
    select: {
      id: true,
      street: true,
      city: true,
      province: true,
      country: true,
      postal_code: true,
    },
  });
};

export default {
  create,
};
