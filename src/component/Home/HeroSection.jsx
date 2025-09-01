import { Carousel, CarouselItem, CarouselCaption, Container } from 'react-bootstrap';
import Image from 'next/image';
import styles from "@/app/style/HeroSection.module.css";

function HeroSection() {
  return (
        <section className={styles.hero}>
          <Container>
    <Carousel>
      <CarouselItem>
        <div className={styles.imageWrapper}>
        <Image
          className="d-block w-100"
          src="https://www.shutterstock.com/image-photo/barbed-wires-on-indian-pakistani-260nw-2618766045.jpg"
          alt="Barbed wires on Indian and Pakistani flags"
          width={800}
          height={600}
          priority
        />
        </div>
        <CarouselCaption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </CarouselCaption>
      </CarouselItem>
      <CarouselItem>
        <Image
          className="d-block w-100"
          src="https://www.shutterstock.com/image-illustration/pakistan-flag-fist-against-indian-260nw-2596483253.jpg"
          alt="Barbed wires on Indian and Pakistani flags"
          width={800}
          height={600}
          priority
        />
        <CarouselCaption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </CarouselCaption>
      </CarouselItem>
    </Carousel>
    </Container>
    </section>
  );
}

export default HeroSection;
