import {LinkedList} from "./linked-list.js";

class HashMap {
    #capacity;
    #buckets;
    #size;
    #loadFactor;

    constructor(capacity = 16) {
        this.#capacity = capacity;
        this.#buckets = [];
        this.#size = 0;
        this.#loadFactor = 0.75;

        for(let i = 0; i < this.#capacity; i++) {
            this.#buckets[i] = new LinkedList();
        }
    }

    //'capacity' is private varable and a getter, so it can be reached from outside of the instance but canno be modified
    get capacity() {
        return this.#capacity;
    }

    hash(key) {
        //in this project, key is string only
        let hashCode = 0;
        const primeNumber = 17;
        for(let i = 0; i < key.length; i++) {
            hashCode = (hashCode * primeNumber + key.charCodeAt(i)) % this.#capacity;
        }
        return hashCode;
    }

    getBucketIndex(key) {
        return this.hash(key) % this.#capacity;
    }

    expand() {
        this.#capacity = this.#capacity * 2;
        const oldBuckets = this.#buckets;
        this.#buckets = [];
        this.#size = 0;
        for(let i = 0; i < this.#capacity; i++) {
            this.#buckets[i] = new LinkedList();
        }

        for(const oldBucket of oldBuckets) {
                let current = oldBucket.head;
                while(current !== null) {
                    this.set(current.key, current.value);
                    current = current.nextNode;
                }                
        }
    }

    evaluate() {
        return this.#size / this.#capacity > this.#loadFactor
            ? true
            : false;
    }

    set(key, value) {
        const theIndex = this.getBucketIndex(key);
        if(!this.#buckets[theIndex].contains(key)) {
            this.#size++;
        }
        this.#buckets[theIndex].write(key, value);   
        
        if(this.evaluate()) this.expand();
    }
    
    //return 'null' if key is not exist
    get(key) {
        const theIndex = this.getBucketIndex(key);
        return this.#buckets[theIndex].get(key);
    }

    has(key) {
        const theIndex = this.getBucketIndex(key);
        return this.#buckets[theIndex].contains(key);
    }

    remove(key) {
        const theIndex = this.getBucketIndex(key);
        const removed = this.#buckets[theIndex].remove(key);
        if(removed) this.#size--;
        return removed;
    }

    length() {
        return this.#size;
    }

    clear() {
        for(let i = 0; i < this.#capacity; i++) {
            this.#buckets[i].clear();
        };
        this.#size = 0;
    }

    //return all keys in an array
    keys() {
        let keysArray = [];
        for(let i = 0; i < this.#capacity; i++) {
            keysArray.push(this.#buckets[i].getKeys());
        }

        return keysArray.flat();
    }

    //return all values in an array
    values() {
        let valuesArray = [];
        for(let i = 0; i < this.#capacity; i++) {
            valuesArray.push(this.#buckets[i].getValues());
        }

        return valuesArray.flat();
    }


}




export {HashMap}
