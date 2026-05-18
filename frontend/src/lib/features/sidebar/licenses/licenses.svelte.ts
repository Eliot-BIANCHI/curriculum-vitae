import Field, {
  DEFAULT_FIELD,
  retrieveBoolean,
  retrieveField,
  retrieveString,
  type FieldConstructor,
} from "../../field.svelte";
import type { LicensesKeys } from "../../utils";

const DEFAULT_MOPED: FieldConstructor = {
  value: "Permis cyclomoteur - AM",
  active: false,
};

const DEFAULT_MOTORCYCLE: FieldConstructor = {
  value: "Permis moto - A",
  active: false,
};

const DEFAULT_CAR: FieldConstructor = {
  value: "Permis auto - B",
  active: true,
};

const DEFAULT_HEAVY_TRUCK: FieldConstructor = {
  value: "Permis poids lourds - C",
  active: false,
};

const DEFAULT_PASSENGER_TRANSPORT: FieldConstructor = {
  value: "Permis transport de personnes - D",
  active: false,
};

const DEFAULT_TRAILER: FieldConstructor = {
  value: "Permis remorque - E",
  active: false,
};

export default class Licenses {
  isVisible: boolean = $state(false);
  title: string = $state("");

  moped: Field = $state(DEFAULT_FIELD);
  motorcycle: Field = $state(DEFAULT_FIELD);
  car: Field = $state(DEFAULT_FIELD);
  heavyTruck: Field = $state(DEFAULT_FIELD);
  passengerTransport: Field = $state(DEFAULT_FIELD);
  trailer: Field = $state(DEFAULT_FIELD);

  keys: LicensesKeys = $state({
    isVisible: "",
    title: "",
    moped: "",
    motorcycle: "",
    car: "",
    heavyTruck: "",
    passengerTransport: "",
    trailer: "",
  });

  load(keys: LicensesKeys) {
    this.isVisible = retrieveBoolean(keys.isVisible, "true");

    this.title = retrieveString(keys.title, "Informations");

    this.moped = retrieveField(keys.moped, DEFAULT_MOPED);
    this.motorcycle = retrieveField(keys.motorcycle, DEFAULT_MOTORCYCLE);

    this.car = retrieveField(keys.car, DEFAULT_CAR);
    this.heavyTruck = retrieveField(keys.heavyTruck, DEFAULT_HEAVY_TRUCK);

    this.passengerTransport = retrieveField(
      keys.passengerTransport,
      DEFAULT_PASSENGER_TRANSPORT,
    );
    this.trailer = retrieveField(keys.trailer, DEFAULT_TRAILER);

    this.keys = keys;
  }

  updateIsVisible() {
    this.isVisible = !this.isVisible;

    localStorage.setItem(this.keys.isVisible, this.isVisible.toString());
  }

  saveTitleToStorage() {
    localStorage.setItem(this.keys.title, this.title);
  }

  updateMopedLicense() {
    localStorage.setItem(this.keys.moped, JSON.stringify(this.moped));
  }

  updateMotorcycleLicense() {
    localStorage.setItem(this.keys.motorcycle, JSON.stringify(this.motorcycle));
  }

  updateCarLicense() {
    localStorage.setItem(this.keys.car, JSON.stringify(this.car));
  }

  updateHeavyTruckLicense() {
    localStorage.setItem(this.keys.heavyTruck, JSON.stringify(this.heavyTruck));
  }

  updatePassengerTransportLicense() {
    localStorage.setItem(
      this.keys.passengerTransport,
      JSON.stringify(this.passengerTransport),
    );
  }

  updateTrailerLicense() {
    localStorage.setItem(this.keys.trailer, JSON.stringify(this.trailer));
  }
}
