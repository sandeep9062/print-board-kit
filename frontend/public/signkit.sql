--
-- PostgreSQL database dump
--

\restrict ae8PjnibFYnMyfpb2IH0wxym5sisC9DMdI6pd9zBprxsvmeqNIFG7JAPp9eBYtK

-- Dumped from database version 15.15 (Homebrew)
-- Dumped by pg_dump version 18.0

-- Started on 2026-01-05 17:36:18 IST

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 223 (class 1255 OID 24631)
-- Name: update_updated_at_column(); Type: FUNCTION; Schema: public; Owner: sandeepsaini
--

CREATE FUNCTION public.update_updated_at_column() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;


ALTER FUNCTION public.update_updated_at_column() OWNER TO sandeepsaini;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 222 (class 1259 OID 16442)
-- Name: addons; Type: TABLE; Schema: public; Owner: sandeepsaini
--

CREATE TABLE public.addons (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    price numeric(10,2) NOT NULL,
    stock integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    media jsonb DEFAULT '[]'::jsonb,
    type character varying(50),
    status character varying(50) DEFAULT 'active'::character varying NOT NULL,
    stockstatus character varying(20) DEFAULT 'in_stock'::character varying,
    isactive boolean DEFAULT true,
    CONSTRAINT addons_status_check CHECK (((status)::text = ANY ((ARRAY['active'::character varying, 'inactive'::character varying, 'discontinued'::character varying])::text[]))),
    CONSTRAINT addons_stockstatus_check CHECK (((stockstatus)::text = ANY ((ARRAY['in_stock'::character varying, 'medium'::character varying, 'low_stock'::character varying])::text[]))),
    CONSTRAINT addons_type_check CHECK (((type)::text = ANY ((ARRAY['universal'::character varying, 'bump'::character varying])::text[])))
);


ALTER TABLE public.addons OWNER TO sandeepsaini;

--
-- TOC entry 221 (class 1259 OID 16441)
-- Name: addons_id_seq; Type: SEQUENCE; Schema: public; Owner: sandeepsaini
--

CREATE SEQUENCE public.addons_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.addons_id_seq OWNER TO sandeepsaini;

--
-- TOC entry 3901 (class 0 OID 0)
-- Dependencies: 221
-- Name: addons_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: sandeepsaini
--

ALTER SEQUENCE public.addons_id_seq OWNED BY public.addons.id;


--
-- TOC entry 214 (class 1259 OID 16389)
-- Name: categories; Type: TABLE; Schema: public; Owner: sandeepsaini
--

CREATE TABLE public.categories (
    id character varying(50) NOT NULL,
    name character varying(255) NOT NULL,
    icon character varying(100),
    description text,
    media jsonb,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    is_active boolean DEFAULT true,
    industry character varying(255),
    stickerkit_price numeric(10,2) DEFAULT 1400.16,
    standardkit_price numeric(10,2) DEFAULT 1680.19,
    premiumkit_price numeric(10,2) DEFAULT 1932.22
);


ALTER TABLE public.categories OWNER TO sandeepsaini;

--
-- TOC entry 216 (class 1259 OID 16398)
-- Name: category_signs; Type: TABLE; Schema: public; Owner: sandeepsaini
--

CREATE TABLE public.category_signs (
    id integer NOT NULL,
    category_id character varying(50),
    sign_text text NOT NULL,
    size character varying(50),
    media jsonb DEFAULT '[]'::jsonb,
    is_active boolean DEFAULT true,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    stickerkit_price numeric(10,2) DEFAULT 50.16,
    standardkit_price numeric(10,2) DEFAULT 60.19,
    premiumkit_price numeric(10,2) DEFAULT 69.22
);


ALTER TABLE public.category_signs OWNER TO sandeepsaini;

--
-- TOC entry 215 (class 1259 OID 16397)
-- Name: category_signs_id_seq; Type: SEQUENCE; Schema: public; Owner: sandeepsaini
--

CREATE SEQUENCE public.category_signs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.category_signs_id_seq OWNER TO sandeepsaini;

--
-- TOC entry 3902 (class 0 OID 0)
-- Dependencies: 215
-- Name: category_signs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: sandeepsaini
--

ALTER SEQUENCE public.category_signs_id_seq OWNED BY public.category_signs.id;


--
-- TOC entry 218 (class 1259 OID 16412)
-- Name: orders; Type: TABLE; Schema: public; Owner: sandeepsaini
--

CREATE TABLE public.orders (
    id integer NOT NULL,
    customer_name character varying(255) NOT NULL,
    customer_email character varying(255) NOT NULL,
    total_amount numeric(10,2) NOT NULL,
    status character varying(50) DEFAULT 'pending'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    phone character varying(20),
    address text,
    city character varying(100),
    pincode character varying(10),
    order_data jsonb DEFAULT '{}'::jsonb,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    order_status character varying(50) DEFAULT 'Pending'::character varying,
    CONSTRAINT orders_order_status_check CHECK (((order_status)::text = ANY ((ARRAY['Pending'::character varying, 'In-Progress'::character varying, 'Shipped'::character varying, 'Delivered'::character varying])::text[])))
);


ALTER TABLE public.orders OWNER TO sandeepsaini;

--
-- TOC entry 217 (class 1259 OID 16411)
-- Name: orders_id_seq; Type: SEQUENCE; Schema: public; Owner: sandeepsaini
--

CREATE SEQUENCE public.orders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.orders_id_seq OWNER TO sandeepsaini;

--
-- TOC entry 3903 (class 0 OID 0)
-- Dependencies: 217
-- Name: orders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: sandeepsaini
--

ALTER SEQUENCE public.orders_id_seq OWNED BY public.orders.id;


--
-- TOC entry 220 (class 1259 OID 16423)
-- Name: payments; Type: TABLE; Schema: public; Owner: sandeepsaini
--

CREATE TABLE public.payments (
    id integer NOT NULL,
    order_id integer,
    razorpay_order_id character varying(255),
    razorpay_payment_id character varying(255),
    razorpay_signature character varying(255),
    amount numeric(10,2) NOT NULL,
    currency character varying(10) DEFAULT 'INR'::character varying,
    payment_status character varying(50) DEFAULT 'initiated'::character varying,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    payment_method character varying(50) DEFAULT 'razorpay'::character varying,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.payments OWNER TO sandeepsaini;

--
-- TOC entry 219 (class 1259 OID 16422)
-- Name: payments_id_seq; Type: SEQUENCE; Schema: public; Owner: sandeepsaini
--

CREATE SEQUENCE public.payments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payments_id_seq OWNER TO sandeepsaini;

--
-- TOC entry 3904 (class 0 OID 0)
-- Dependencies: 219
-- Name: payments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: sandeepsaini
--

ALTER SEQUENCE public.payments_id_seq OWNED BY public.payments.id;


--
-- TOC entry 3714 (class 2604 OID 16445)
-- Name: addons id; Type: DEFAULT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.addons ALTER COLUMN id SET DEFAULT nextval('public.addons_id_seq'::regclass);


--
-- TOC entry 3695 (class 2604 OID 16401)
-- Name: category_signs id; Type: DEFAULT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.category_signs ALTER COLUMN id SET DEFAULT nextval('public.category_signs_id_seq'::regclass);


--
-- TOC entry 3702 (class 2604 OID 16415)
-- Name: orders id; Type: DEFAULT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.orders ALTER COLUMN id SET DEFAULT nextval('public.orders_id_seq'::regclass);


--
-- TOC entry 3708 (class 2604 OID 16426)
-- Name: payments id; Type: DEFAULT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.payments ALTER COLUMN id SET DEFAULT nextval('public.payments_id_seq'::regclass);


--
-- TOC entry 3895 (class 0 OID 16442)
-- Dependencies: 222
-- Data for Name: addons; Type: TABLE DATA; Schema: public; Owner: sandeepsaini
--

COPY public.addons (id, name, price, stock, created_at, updated_at, media, type, status, stockstatus, isactive) FROM stdin;
64	Mounting Strips	419.16	250	2026-01-05 13:15:59.555303+05:30	2026-01-05 16:16:54.286806+05:30	[{"url": "/uploads/1767610012732-pexels-fr3nks-305564.jpg", "type": "image"}, {"url": "/uploads/1767610012741-pexels-thepaintedsquare-1118429.jpg", "type": "image"}, {"url": "/uploads/1767610012744-pexels-fr3nks-305566.jpg", "type": "image"}]	universal	active	in_stock	t
65	Wall Anchors	335.16	180	2026-01-05 13:15:59.555303+05:30	2026-01-05 16:17:08.335266+05:30	[{"url": "/uploads/1767610026832-Screenshot 2025-12-23 at 23.47.39.png", "type": "image"}, {"url": "/uploads/1767610026838-pexels-fr3nks-305564.jpg", "type": "image"}, {"url": "/uploads/1767610026845-pexels-thepaintedsquare-1118429.jpg", "type": "image"}, {"url": "/uploads/1767610026848-pexels-fr3nks-305566.jpg", "type": "image"}]	universal	active	in_stock	t
53	Heavy Duty Mounts	671.16	95	2026-01-05 11:20:43.587684+05:30	2026-01-05 16:17:18.916659+05:30	[{"url": "/uploads/1767610037188-Screenshot 2025-08-28 at 12.21.50.png", "type": "image"}, {"url": "/uploads/1767610037188-Screenshot 2025-08-26 at 10.09.12.png", "type": "image"}, {"url": "/uploads/1767610037191-Screenshot 2025-08-25 at 14.44.55.png", "type": "image"}, {"url": "/uploads/1767610037194-Screenshot 2025-08-25 at 14.44.47.png", "type": "image"}]	universal	active	in_stock	t
66	Magnetic Strips	503.16	120	2026-01-05 13:15:59.555303+05:30	2026-01-05 16:17:40.115754+05:30	[{"url": "/uploads/1767609999492-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767609999636-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}, {"url": "/uploads/1767609999668-6474267-uhd_3840_2160_25fps.mp4", "type": "video"}, {"url": "/uploads/1767610049017-Screenshot 2025-12-23 at 23.47.39.png", "type": "image"}, {"url": "/uploads/1767610049020-pexels-fr3nks-305564.jpg", "type": "image"}]	universal	active	in_stock	t
76	Heavy Duty Tape	800.00	200	2026-01-05 13:26:14.057824+05:30	2026-01-05 16:28:56.282997+05:30	[{"url": "/uploads/1767610072182-Screenshot 2025-08-25 at 14.44.47.png", "type": "image"}]	bump	active	in_stock	t
70	Extra Door Hangers	200.00	150	2026-01-05 13:15:59.555303+05:30	2026-01-05 16:29:07.827307+05:30	[{"url": "/uploads/1767610084981-pexels-thepaintedsquare-1118429.jpg", "type": "image"}]	bump	active	in_stock	t
\.


--
-- TOC entry 3887 (class 0 OID 16389)
-- Dependencies: 214
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: sandeepsaini
--

COPY public.categories (id, name, icon, description, media, created_at, updated_at, is_active, industry, stickerkit_price, standardkit_price, premiumkit_price) FROM stdin;
retail	Retail	retail	Retail signage kit	[{"url": "/uploads/1767177293921-Screenshot 2025-08-25 at 14.44.47.png", "type": "image"}]	2025-12-30 14:55:01.237922	2026-01-01 10:53:32.682708+05:30	t	\N	1400.16	1680.19	1932.22
asasasasas	nextauth	authentication	authentication signage category	[{"url": "/uploads/1767249448526-6474267-uhd_3840_2160_25fps.mp4", "type": "video"}, {"url": "/uploads/1767249448571-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}, {"url": "/uploads/1767339409824-5286357-hd_1920_1080_30fps.mp4", "type": "video"}, {"url": "/uploads/1767339409860-4622512-uhd_3840_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767339409924-Screenshot 2025-12-31 at 14.34.47.png", "type": "image"}, {"url": "/uploads/1767339409926-Screenshot 2025-12-31 at 14.34.38.png", "type": "image"}]	2026-01-01 11:27:10.116955	2026-01-02 13:06:51.717759+05:30	t	authentication	1400.16	1680.19	1932.22
restaurant	Restaurant	food	food signage category	[{"url": "/uploads/1767340497799-4622512-uhd_3840_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767340497861-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767340497970-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}, {"url": "/uploads/1767340497991-6474267-uhd_3840_2160_25fps.mp4", "type": "video"}]	2025-12-30 14:55:01.237922	2026-01-02 13:25:20.070619+05:30	t	food	1400.16	1680.19	1932.22
wqrqwrqw	postgresql	database	database signage category	[{"url": "/uploads/1767246889444-desktop89.jpg", "type": "image"}, {"url": "/uploads/1767246889451-hero-image.png", "type": "image"}, {"url": "/uploads/1767340164699-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767340164817-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}]	2025-12-31 15:25:43.444666	2026-01-02 13:19:57.193505+05:30	t	database	1400.16	1680.19	1932.22
wqewqeqweqw	office	cooperate	cooperate signage category	[{"url": "/uploads/1767246871809-desktop3.jpg", "type": "image"}, {"url": "/uploads/1767246871816-desktop4.jpg", "type": "image"}]	2026-01-01 11:24:04.374942	2026-01-02 13:29:47.69389+05:30	t	cooperate	1400.16	1680.19	1932.22
restura	palace	food 	food  signage category	[{"url": "/uploads/1767250353337-6474267-uhd_3840_2160_25fps.mp4", "type": "video"}, {"url": "/uploads/1767250353389-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}, {"url": "/uploads/1767250513520-Screenshot 2025-12-23 at 23.47.39.png", "type": "image"}]	2026-01-01 12:25:15.72826	2026-01-02 13:30:27.360258+05:30	t	food 	1400.16	1680.19	1932.22
office	clinic	hospital	hospital signage category	[{"url": "/uploads/1767177273788-Screenshot 2025-08-25 at 14.44.55.png", "type": "image"}, {"url": "/uploads/1767245208782-pexels-fr3nks-305564.jpg", "type": "image"}, {"url": "/uploads/1767342259194-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767342259331-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}]	2025-12-30 14:55:01.237922	2026-01-02 13:54:21.248619+05:30	t	hospital	1400.16	1680.19	1932.22
sdadasd	sticker	papers	papers signage category	[{"url": "/uploads/1767177323399-Screenshot 2025-08-28 at 12.21.50.png", "type": "image"}]	2025-12-31 15:16:50.710062	2026-01-02 13:24:33.327082+05:30	t	papers	1400.16	1680.19	1932.22
medical	dental clinic	medical	Medical signage category	[{"url": "/uploads/1767176960188-Screenshot 2025-08-25 at 14.44.47.png", "type": "image"}]	2025-12-30 14:55:01.237922	2026-01-05 11:21:45.852522+05:30	t	Medical	1400.16	1680.19	1932.22
gccmmchfchg	Luxury Furniture	furniture	furniture signage category	[{"url": "/uploads/1767247558684-desktop8.jpg", "type": "image"}]	2025-12-30 16:43:48.261345	2026-01-05 11:22:22.492481+05:30	t	furniture	1400.16	1680.19	1932.22
\.


--
-- TOC entry 3889 (class 0 OID 16398)
-- Dependencies: 216
-- Data for Name: category_signs; Type: TABLE DATA; Schema: public; Owner: sandeepsaini
--

COPY public.category_signs (id, category_id, sign_text, size, media, is_active, updated_at, stickerkit_price, standardkit_price, premiumkit_price) FROM stdin;
318	office	Meeting in Progress		[]	t	2026-01-02 13:54:21.287449+05:30	50.16	60.19	69.22
319	office	Open		[]	t	2026-01-02 13:54:21.289054+05:30	50.16	60.19	69.22
320	office	Please Wait		[]	t	2026-01-02 13:54:21.289701+05:30	50.16	60.19	69.22
245	restaurant	Open	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
246	restaurant	Closed	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
247	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
248	restaurant	Open	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
249	restaurant	Closed	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
250	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
251	restura	sdfasdfds	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
252	restura	dsfasfdsfasdfadsf	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
99	retail	Sale	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
100	retail	Open	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
101	retail	Closed	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
253	restura	dfasfdsafafsfasdfsafsasafsafsda	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
254	restura	sdafsfsafdafsafasfsfsa	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
197	asasasasas	assasdadasdas	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
198	asasasasas	sdsadsadsa	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
199	asasasasas	sdasdasdasdasd	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
200	asasasasas	sadasdasdasd	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
321	office	Meeting in Progress		[]	t	2026-01-02 13:54:21.290374+05:30	50.16	60.19	69.22
322	office	Open		[]	t	2026-01-02 13:54:21.290998+05:30	50.16	60.19	69.22
323	office	Closed		[]	t	2026-01-02 13:54:21.291543+05:30	50.16	60.19	69.22
324	office	Meeting in Progress		[]	t	2026-01-02 13:54:21.292089+05:30	50.16	60.19	69.22
325	office	Open		[]	t	2026-01-02 13:54:21.292727+05:30	50.16	60.19	69.22
326	office	Closed		[{"url": "/uploads/1767342243964-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767342244079-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}]	t	2026-01-02 13:54:21.293268+05:30	50.16	60.19	69.22
132	retail	Sale	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
133	retail	Open	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
134	retail	Closed	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
329	restaurant	Open	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
330	restaurant	Closed	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
331	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
332	retail	Sale	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
333	retail	Open	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
334	retail	Closed	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
335	office	Meeting in Progress	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
336	office	Open	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
337	office	Closed	\N	[]	t	2026-01-05 11:20:43.563287+05:30	50.16	60.19	69.22
341	medical	Doctor In		[{"url": "/uploads/1767592278565-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}, {"url": "/uploads/1767592278704-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}, {"url": "/uploads/1767592278729-6474267-uhd_3840_2160_25fps.mp4", "type": "video"}]	t	2026-01-05 11:21:45.891578+05:30	50.16	60.19	69.22
342	medical	Doctor Out		[{"url": "/uploads/1767592288701-pexels-fr3nks-305564.jpg", "type": "image"}, {"url": "/uploads/1767592288710-pexels-thepaintedsquare-1118429.jpg", "type": "image"}, {"url": "/uploads/1767592288716-pexels-fr3nks-305566.jpg", "type": "image"}]	t	2026-01-05 11:21:45.901633+05:30	50.16	60.19	69.22
289	restaurant	Open	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
290	restaurant	Closed	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
291	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
292	retail	Sale	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
217	wqrqwrqw	sandeep	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
218	wqrqwrqw	nextjs	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
219	wqrqwrqw	mongodb	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
220	wqrqwrqw	postgresql	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
343	medical	Appointment Only		[]	t	2026-01-05 11:21:45.902608+05:30	50.16	60.19	69.22
357	restaurant	Open	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
358	restaurant	Closed	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
359	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
360	retail	Sale	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
361	retail	Open	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
362	retail	Closed	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
363	office	Meeting in Progress	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
364	office	Open	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
365	office	Closed	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
366	medical	Doctor In	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
367	medical	Doctor Out	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
368	medical	Appointment Only	\N	[]	t	2026-01-05 11:49:25.729721+05:30	50.16	60.19	69.22
369	restaurant	Open	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
370	restaurant	Closed	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
371	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
372	retail	Sale	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
373	retail	Open	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
374	retail	Closed	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
375	office	Meeting in Progress	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
376	office	Open	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
377	office	Closed	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
293	retail	Open	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
294	retail	Closed	\N	[]	t	2026-01-02 13:43:59.627705+05:30	50.16	60.19	69.22
378	medical	Doctor In	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
379	medical	Doctor Out	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
380	medical	Appointment Only	\N	[]	t	2026-01-05 13:15:59.549618+05:30	50.16	60.19	69.22
381	restaurant	Open	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
382	restaurant	Closed	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
383	restaurant	Please Wait to be Seated	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
384	retail	Sale	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
385	retail	Open	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
386	retail	Closed	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
387	office	Meeting in Progress	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
388	office	Open	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
389	office	Closed	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
344	medical	Doctor In		[{"url": "/uploads/1767592302307-5286357-hd_1920_1080_30fps.mp4", "type": "video"}, {"url": "/uploads/1767592302343-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}, {"url": "/uploads/1767592302368-6474267-uhd_3840_2160_25fps.mp4", "type": "video"}]	t	2026-01-05 11:21:45.90322+05:30	50.16	60.19	69.22
345	medical	Doctor Out		[]	t	2026-01-05 11:21:45.904519+05:30	50.16	60.19	69.22
346	medical	Appointment Only		[]	t	2026-01-05 11:21:45.905315+05:30	50.16	60.19	69.22
347	medical	Doctor In		[]	t	2026-01-05 11:21:45.906178+05:30	50.16	60.19	69.22
348	medical	Doctor Out		[]	t	2026-01-05 11:21:45.908097+05:30	50.16	60.19	69.22
349	medical	Appointment Only		[]	t	2026-01-05 11:21:45.908499+05:30	50.16	60.19	69.22
350	medical	Doctor In		[]	t	2026-01-05 11:21:45.908854+05:30	50.16	60.19	69.22
351	medical	Doctor Out		[]	t	2026-01-05 11:21:45.909175+05:30	50.16	60.19	69.22
352	medical	Appointment Only		[]	t	2026-01-05 11:21:45.909479+05:30	50.16	60.19	69.22
355	gccmmchfchg	media is offf	4 * 6	[{"url": "/uploads/1767341867171-Screenshot 2025-12-23 at 23.47.39.png", "type": "image"}, {"url": "/uploads/1767341953003-6824285-uhd_3840_2160_30fps.mp4", "type": "video"}]	t	2026-01-05 11:22:22.540775+05:30	50.16	60.19	69.22
356	gccmmchfchg	music is not allowed	23*12	[{"url": "/uploads/1767341913422-4766263-uhd_4096_2160_24fps.mp4", "type": "video"}]	t	2026-01-05 11:22:22.54238+05:30	50.16	60.19	69.22
390	medical	Doctor In	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
391	medical	Doctor Out	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
392	medical	Appointment Only	\N	[]	t	2026-01-05 13:26:14.054449+05:30	50.16	60.19	69.22
\.


--
-- TOC entry 3891 (class 0 OID 16412)
-- Dependencies: 218
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: sandeepsaini
--

COPY public.orders (id, customer_name, customer_email, total_amount, status, created_at, phone, address, city, pincode, order_data, updated_at, order_status) FROM stdin;
19	sandeep saini	sandeep@gmail.com	5472.16	completed	2026-01-05 17:19:29.265251	9729907338	sasdsad,sadsadasdas,delhi	delhi	134118	{"cart": [{"id": "office-standard-1767613723754", "kitId": "office", "price": 5472.16, "quantity": 1, "materialId": "standard", "signQuantities": {"Meeting in Progress": 10}}], "shipping": {"city": "delhi", "address": "sasdsad,sadsadasdas,delhi", "pincode": "134118"}, "orderPlacedAt": "2026-01-05T11:49:29.270Z", "addOnQuantities": {}, "orderBumpSelections": {}}	2026-01-05 17:19:50.656287+05:30	Pending
20	sasasa asa	asasa@gmail.com	1680.19	completed	2026-01-05 17:25:06.438689	9749987446	asfasf,asfadf	delhi	132112	{"cart": [{"id": "office-standard-1767614078836", "kitId": "office", "price": 1680.19, "quantity": 1, "materialId": "standard", "signQuantities": {}}], "shipping": {"city": "delhi", "address": "asfasf,asfadf", "pincode": "132112"}, "orderPlacedAt": "2026-01-05T11:55:06.443Z", "addOnQuantities": {}, "orderBumpSelections": {}}	2026-01-05 17:27:01.173272+05:30	Shipped
\.


--
-- TOC entry 3893 (class 0 OID 16423)
-- Dependencies: 220
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: sandeepsaini
--

COPY public.payments (id, order_id, razorpay_order_id, razorpay_payment_id, razorpay_signature, amount, currency, payment_status, created_at, payment_method, updated_at) FROM stdin;
15	19	order_S0BcseArBnqAPT	pay_S0BczKybWC4Iis	251df45da72b92c00d51504f1d08be4f050f274bb88464dc140bea6ba208573b	5472.16	INR	success	2026-01-05 17:19:29.265251	razorpay	2026-01-05 17:19:50.656287+05:30
16	20	order_S0Bion5cMf4tRv	pay_S0Biw5JyHPaxds	c57eae5235304f415ad86f1d15059d448db25c1ced7e22abffcef1ba5730e45c	1680.19	INR	success	2026-01-05 17:25:06.438689	razorpay	2026-01-05 17:25:28.556008+05:30
\.


--
-- TOC entry 3905 (class 0 OID 0)
-- Dependencies: 221
-- Name: addons_id_seq; Type: SEQUENCE SET; Schema: public; Owner: sandeepsaini
--

SELECT pg_catalog.setval('public.addons_id_seq', 77, true);


--
-- TOC entry 3906 (class 0 OID 0)
-- Dependencies: 215
-- Name: category_signs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: sandeepsaini
--

SELECT pg_catalog.setval('public.category_signs_id_seq', 392, true);


--
-- TOC entry 3907 (class 0 OID 0)
-- Dependencies: 217
-- Name: orders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: sandeepsaini
--

SELECT pg_catalog.setval('public.orders_id_seq', 20, true);


--
-- TOC entry 3908 (class 0 OID 0)
-- Dependencies: 219
-- Name: payments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: sandeepsaini
--

SELECT pg_catalog.setval('public.payments_id_seq', 16, true);


--
-- TOC entry 3737 (class 2606 OID 16451)
-- Name: addons addons_pkey; Type: CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.addons
    ADD CONSTRAINT addons_pkey PRIMARY KEY (id);


--
-- TOC entry 3727 (class 2606 OID 16396)
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- TOC entry 3729 (class 2606 OID 16405)
-- Name: category_signs category_signs_pkey; Type: CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.category_signs
    ADD CONSTRAINT category_signs_pkey PRIMARY KEY (id);


--
-- TOC entry 3731 (class 2606 OID 16421)
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- TOC entry 3733 (class 2606 OID 16433)
-- Name: payments payments_pkey; Type: CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_pkey PRIMARY KEY (id);


--
-- TOC entry 3735 (class 2606 OID 16435)
-- Name: payments payments_razorpay_order_id_key; Type: CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_razorpay_order_id_key UNIQUE (razorpay_order_id);


--
-- TOC entry 3744 (class 2620 OID 24637)
-- Name: addons update_addons_updated_at; Type: TRIGGER; Schema: public; Owner: sandeepsaini
--

CREATE TRIGGER update_addons_updated_at BEFORE UPDATE ON public.addons FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- TOC entry 3740 (class 2620 OID 24638)
-- Name: categories update_categories_updated_at; Type: TRIGGER; Schema: public; Owner: sandeepsaini
--

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON public.categories FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- TOC entry 3741 (class 2620 OID 24639)
-- Name: category_signs update_category_signs_updated_at; Type: TRIGGER; Schema: public; Owner: sandeepsaini
--

CREATE TRIGGER update_category_signs_updated_at BEFORE UPDATE ON public.category_signs FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- TOC entry 3742 (class 2620 OID 24640)
-- Name: orders update_orders_updated_at; Type: TRIGGER; Schema: public; Owner: sandeepsaini
--

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- TOC entry 3743 (class 2620 OID 24644)
-- Name: payments update_payments_updated_at; Type: TRIGGER; Schema: public; Owner: sandeepsaini
--

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- TOC entry 3738 (class 2606 OID 16406)
-- Name: category_signs category_signs_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.category_signs
    ADD CONSTRAINT category_signs_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- TOC entry 3739 (class 2606 OID 16436)
-- Name: payments payments_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: sandeepsaini
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE;


-- Completed on 2026-01-05 17:36:18 IST

--
-- PostgreSQL database dump complete
--

\unrestrict ae8PjnibFYnMyfpb2IH0wxym5sisC9DMdI6pd9zBprxsvmeqNIFG7JAPp9eBYtK

